import { connectToDatabase } from '@/lib/db';
import { Mark, Student } from '@/lib/models';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    const searchParams = request.nextUrl.searchParams;
    const studentId = searchParams.get('studentId');

    if (!studentId) {
      // Return all marks for stats
      const marks = await Mark.find().lean();
      const total = await Mark.countDocuments();
      
      return NextResponse.json(
        {
          success: true,
          data: marks,
          pagination: { total },
        },
        { status: 200 }
      );
    }

    const marks = await Mark.find({ studentId })
      .sort({ createdAt: -1 })
      .lean();

    // Calculate totals and average
    const totalMarks = marks.reduce((sum, mark) => sum + mark.marks, 0);
    const averageMarks = marks.length > 0 ? totalMarks / marks.length : 0;

    return NextResponse.json(
      {
        success: true,
        data: marks,
        stats: {
          totalMarks: Math.round(totalMarks * 100) / 100,
          averageMarks: Math.round(averageMarks * 100) / 100,
          subjectCount: marks.length,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching marks:', error);
    return NextResponse.json(
      { success: false, message: 'Error fetching marks' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const { studentId, subject, marksObtained, marks, totalMarks } = await request.json();
    const marksValue = marksObtained ?? marks;

    // Validation
    if (!studentId || !subject || marksValue === undefined) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Verify student exists
    const student = await Student.findOne({ studentId });
    if (!student) {
      return NextResponse.json(
        { success: false, message: 'Student not found' },
        { status: 404 }
      );
    }

    // Check if mark already exists for this subject
    const existingMark = await Mark.findOne({ studentId, subject });
    if (existingMark) {
      // Update existing mark
      existingMark.marks = marksValue;
      existingMark.totalMarks = totalMarks || 100;
      await existingMark.save();
      return NextResponse.json(
        { success: true, data: existingMark },
        { status: 200 }
      );
    }

    // Create new mark
    const mark = await Mark.create({
      studentId,
      subject,
      marks: marksValue,
      totalMarks: totalMarks || 100,
    });

    return NextResponse.json(
      { success: true, data: mark },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating/updating mark:', error);
    return NextResponse.json(
      { success: false, message: 'Error processing mark' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await connectToDatabase();

    const searchParams = request.nextUrl.searchParams;
    const markId = searchParams.get('markId');

    if (!markId) {
      return NextResponse.json(
        { success: false, message: 'Mark ID is required' },
        { status: 400 }
      );
    }

    const result = await Mark.findByIdAndDelete(markId);

    if (!result) {
      return NextResponse.json(
        { success: false, message: 'Mark not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Mark deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting mark:', error);
    return NextResponse.json(
      { success: false, message: 'Error deleting mark' },
      { status: 500 }
    );
  }
}
