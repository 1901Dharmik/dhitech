import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
  _id: string;
  name: string;
  studentId: string;
  email: string;
  phoneNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMark extends Document {
  _id: string;
  studentId: string;
  subject: string;
  marks: number;
  totalMarks: number;
  createdAt: Date;
}

const StudentSchema = new Schema<IStudent>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    studentId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      match: /.+\@.+\..+/,
    },
    phoneNumber: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const MarkSchema = new Schema<IMark>(
  {
    studentId: {
      type: String,
      required: true,
      index: true,
    },
    subject: {
      type: String,
      required: true,
      enum: ['Math', 'Science', 'English', 'History', 'Social Studies', 'Computer Science'],
    },
    marks: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    totalMarks: {
      type: Number,
      default: 100,
    },
  },
  {
    timestamps: true,
  }
);

// Create compound index for studentId and subject to prevent duplicates
MarkSchema.index({ studentId: 1, subject: 1 }, { unique: true });

export const Student = mongoose.models.Student || mongoose.model<IStudent>('Student', StudentSchema);
export const Mark = mongoose.models.Mark || mongoose.model<IMark>('Mark', MarkSchema);
