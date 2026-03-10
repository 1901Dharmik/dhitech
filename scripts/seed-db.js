const mongoose = require('mongoose');

const DUMMY_STUDENTS = [
  {
    name: 'Aarav Patel',
    studentId: 'STU001',
    email: 'aarav.patel@school.com',
    phoneNumber: '9876543210',
  },
  {
    name: 'Diya Sharma',
    studentId: 'STU002',
    email: 'diya.sharma@school.com',
    phoneNumber: '9876543211',
  },
  {
    name: 'Rohan Gupta',
    studentId: 'STU003',
    email: 'rohan.gupta@school.com',
    phoneNumber: '9876543212',
  },
  {
    name: 'Priya Singh',
    studentId: 'STU004',
    email: 'priya.singh@school.com',
    phoneNumber: '9876543213',
  },
  {
    name: 'Arjun Reddy',
    studentId: 'STU005',
    email: 'arjun.reddy@school.com',
    phoneNumber: '9876543214',
  },
  {
    name: 'Ananya Iyer',
    studentId: 'STU006',
    email: 'ananya.iyer@school.com',
    phoneNumber: '9876543215',
  },
  {
    name: 'Vikram Desai',
    studentId: 'STU007',
    email: 'vikram.desai@school.com',
    phoneNumber: '9876543216',
  },
  {
    name: 'Zara Khan',
    studentId: 'STU008',
    email: 'zara.khan@school.com',
    phoneNumber: '9876543217',
  },
  {
    name: 'Aditya Kumar',
    studentId: 'STU009',
    email: 'aditya.kumar@school.com',
    phoneNumber: '9876543218',
  },
  {
    name: 'Sneha Nair',
    studentId: 'STU010',
    email: 'sneha.nair@school.com',
    phoneNumber: '9876543219',
  },
  {
    name: 'Kabir Verma',
    studentId: 'STU011',
    email: 'kabir.verma@school.com',
    phoneNumber: '9876543220',
  },
  {
    name: 'Ishita Bhat',
    studentId: 'STU012',
    email: 'ishita.bhat@school.com',
    phoneNumber: '9876543221',
  },
  {
    name: 'Samir Ahmed',
    studentId: 'STU013',
    email: 'samir.ahmed@school.com',
    phoneNumber: '9876543222',
  },
  {
    name: 'Priya Chopra',
    studentId: 'STU014',
    email: 'priya.chopra@school.com',
    phoneNumber: '9876543223',
  },
  {
    name: 'Nitin Joshi',
    studentId: 'STU015',
    email: 'nitin.joshi@school.com',
    phoneNumber: '9876543224',
  },
];

const SUBJECTS = ['Math', 'Science', 'English', 'History', 'Geography', 'Physical Education'];

const DUMMY_MARKS = [];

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

    console.log('\n✓ Database seeding completed successfully!');
    console.log(`\n📊 Summary:`);
    console.log(`   • Total students: ${insertedStudents.length}`);
    console.log(`   • Total marks records: ${insertedMarks.length}`);
    console.log(`   • Subjects per student: ${SUBJECTS.length}`);
    console.log(`   • Average marks range: 50-100`);
    console.log(`\n✨ The app now has complete sample data to explore!`);

    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
