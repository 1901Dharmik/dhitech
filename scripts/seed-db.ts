import mongoose from 'mongoose';

interface Student {
  name: string;
  studentId: string;
  email: string;
  phoneNumber?: string;
}

interface Mark {
  studentId: string;
  subject: string;
  marks: number;
}

const DUMMY_STUDENTS: Student[] = [
  {
    name: 'Alice Johnson',
    studentId: 'SID001',
    email: 'alice.johnson@example.com',
    phoneNumber: '1234567890',
  },
  {
    name: 'Bob Smith',
    studentId: 'SID002',
    email: 'bob.smith@example.com',
    phoneNumber: '1234567891',
  },
  {
    name: 'Charlie Brown',
    studentId: 'SID003',
    email: 'charlie.brown@example.com',
    phoneNumber: '1234567892',
  },
  {
    name: 'Diana Prince',
    studentId: 'SID004',
    email: 'diana.prince@example.com',
    phoneNumber: '1234567893',
  },
  {
    name: 'Ethan Hunt',
    studentId: 'SID005',
    email: 'ethan.hunt@example.com',
    phoneNumber: '1234567894',
  },
  {
    name: 'Fiona Green',
    studentId: 'SID006',
    email: 'fiona.green@example.com',
    phoneNumber: '1234567895',
  },
  {
    name: 'George Miller',
    studentId: 'SID007',
    email: 'george.miller@example.com',
    phoneNumber: '1234567896',
  },
  {
    name: 'Hannah Wilson',
    studentId: 'SID008',
    email: 'hannah.wilson@example.com',
    phoneNumber: '1234567897',
  },
];

const SUBJECTS = ['Math', 'Science', 'English', 'History', 'Geography', 'Physical Education'];

const DUMMY_MARKS: Mark[] = [];

// Generate marks for each student
DUMMY_STUDENTS.forEach((student) => {
  SUBJECTS.forEach((subject) => {
    DUMMY_MARKS.push({
      studentId: student.studentId,
      subject,
      marks: Math.floor(Math.random() * (100 - 50 + 1)) + 50, // Random marks between 50-100
    });
  });
});

async function seedDatabase() {
  try {
    const mongoUrl = process.env.MONGODB_URI;
    if (!mongoUrl) {
      console.error('MONGODB_URI environment variable is not set');
      process.exit(1);
    }

    await mongoose.connect(mongoUrl);
    console.log('Connected to MongoDB');

    // Define schemas inline for seeding
    const studentSchema = new mongoose.Schema({
      name: { type: String, required: true },
      studentId: { type: String, required: true, unique: true },
      email: { type: String, required: true, unique: true },
      phoneNumber: String,
      createdAt: { type: Date, default: Date.now },
    });

    const markSchema = new mongoose.Schema({
      studentId: { type: String, required: true },
      subject: { type: String, required: true },
      marks: { type: Number, required: true, min: 0, max: 100 },
      createdAt: { type: Date, default: Date.now },
    });

    const Student = mongoose.models.Student || mongoose.model('Student', studentSchema);
    const Mark = mongoose.models.Mark || mongoose.model('Mark', markSchema);

    // Clear existing data
    console.log('Clearing existing data...');
    await Student.deleteMany({});
    await Mark.deleteMany({});

    // Insert dummy students
    console.log('Inserting dummy students...');
    const insertedStudents = await Student.insertMany(DUMMY_STUDENTS);
    console.log(`✓ Inserted ${insertedStudents.length} students`);

    // Insert dummy marks
    console.log('Inserting dummy marks...');
    const insertedMarks = await Mark.insertMany(DUMMY_MARKS);
    console.log(`✓ Inserted ${insertedMarks.length} marks`);

    console.log('\nDatabase seeding completed successfully!');
    console.log(`\nSummary:`);
    console.log(`- ${insertedStudents.length} students added`);
    console.log(`- ${insertedMarks.length} marks added`);
    console.log(`- Each student has ${SUBJECTS.length} subject marks`);

    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
