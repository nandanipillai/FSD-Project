const Student = require('../models/Student');
const User = require('../models/User');

const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createStudent = async (req, res) => {
  const { name, rollNo, class: studentClass, email, phone, address, password } = req.body;
  if (!name || !rollNo || !studentClass || !email) {
    return res.status(400).json({ message: 'Name, Roll No, Class, and Email are required' });
  }
  try {
    const student = await Student.create({ name, rollNo, class: studentClass, email, phone, address });

    const userPassword = password || 'password123';
    await User.create({
      name,
      email,
      password: userPassword,
      role: 'student',
      studentId: student._id
    });

    res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) return res.status(400).json({ message: 'Student with this email or roll number already exists' });
    res.status(500).json({ message: error.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    await User.findOneAndDelete({ studentId: req.params.id });
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStudents, getStudentById, createStudent, updateStudent, deleteStudent };
