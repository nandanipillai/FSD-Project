const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Attendance = require('../models/Attendance');
const Result = require('../models/Result');

const students = [
  { name: 'Arjun Sharma', rollNo: 'CS001', class: '10-A', email: 'arjun@school.com', phone: '9876543210' },
  { name: 'Priya Patel', rollNo: 'CS002', class: '10-A', email: 'priya@school.com', phone: '9876543211' },
  { name: 'Rohit Kumar', rollNo: 'CS003', class: '10-B', email: 'rohit@school.com', phone: '9876543212' },
  { name: 'Sneha Gupta', rollNo: 'CS004', class: '10-B', email: 'sneha@school.com', phone: '9876543213' },
  { name: 'Vikram Singh', rollNo: 'CS005', class: '11-A', email: 'vikram@school.com', phone: '9876543214' },
  { name: 'Anjali Verma', rollNo: 'CS006', class: '11-A', email: 'anjali@school.com', phone: '9876543215' },
  { name: 'Rahul Mehta', rollNo: 'CS007', class: '11-B', email: 'rahul@school.com', phone: '9876543216' },
  { name: 'Kavya Reddy', rollNo: 'CS008', class: '11-B', email: 'kavya@school.com', phone: '9876543217' },
  { name: 'Amit Joshi', rollNo: 'CS009', class: '12-A', email: 'amit@school.com', phone: '9876543218' },
  { name: 'Pooja Nair', rollNo: 'CS010', class: '12-A', email: 'pooja@school.com', phone: '9876543219' },
];

const teachers = [
  { name: 'Dr. Rajesh Mishra', subject: 'Mathematics', email: 'rajesh.m@school.com', phone: '9811111111', qualification: 'Ph.D Mathematics' },
  { name: 'Mrs. Sunita Rao', subject: 'Science', email: 'sunita.r@school.com', phone: '9811111112', qualification: 'M.Sc Physics' },
  { name: 'Mr. Anil Kapoor', subject: 'English', email: 'anil.k@school.com', phone: '9811111113', qualification: 'M.A English' },
  { name: 'Ms. Deepa Sinha', subject: 'History', email: 'deepa.s@school.com', phone: '9811111114', qualification: 'M.A History' },
  { name: 'Mr. Suresh Pillai', subject: 'Computer Science', email: 'suresh.p@school.com', phone: '9811111115', qualification: 'M.Tech CS' },
];

const subjects = ['Mathematics', 'Science', 'English', 'History', 'Computer Science'];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding...');

    await User.deleteMany({});
    await Student.deleteMany({});
    await Teacher.deleteMany({});
    await Attendance.deleteMany({});
    await Result.deleteMany({});
    console.log('Existing data cleared');

    await User.create({ name: 'Admin User', email: 'admin@school.com', password: 'password123', role: 'admin' });
    console.log('Admin user created');

    const createdStudents = await Student.insertMany(students);
    console.log(`${createdStudents.length} students created`);

    for (const student of createdStudents) {
      await User.create({
        name: student.name,
        email: student.email,
        password: 'password123',
        role: 'student',
        studentId: student._id
      });
    }
    console.log('Student users created');

    await User.create({ name: 'Test Student', email: 'student@school.com', password: 'password123', role: 'student', studentId: createdStudents[0]._id });
    console.log('Test student user created (student@school.com)');

    await Teacher.insertMany(teachers);
    console.log(`${teachers.length} teachers created`);

    const dates = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        dates.push(d.toISOString().split('T')[0]);
      }
    }

    const attendanceRecords = [];
    for (const student of createdStudents) {
      for (const date of dates) {
        attendanceRecords.push({
          studentId: student._id,
          date,
          status: Math.random() > 0.2 ? 'present' : 'absent'
        });
      }
    }
    await Attendance.insertMany(attendanceRecords);
    console.log(`${attendanceRecords.length} attendance records created`);

    const resultRecords = [];
    for (const student of createdStudents) {
      for (const subject of subjects) {
        resultRecords.push({
          studentId: student._id,
          subject,
          marks: Math.floor(Math.random() * 40) + 60,
          examType: 'Mid-Term'
        });
      }
    }
    await Result.insertMany(resultRecords);
    console.log(`${resultRecords.length} result records created`);

    console.log('\n=== Seeding Complete ===');
    console.log('Admin Login: admin@school.com / password123');
    console.log('Student Login: student@school.com / password123');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDB();
