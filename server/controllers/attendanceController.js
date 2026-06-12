const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

const getAttendance = async (req, res) => {
  try {
    const { studentId, date } = req.query;
    const filter = {};
    if (studentId) filter.studentId = studentId;
    if (date) filter.date = date;
    const attendance = await Attendance.find(filter).populate('studentId', 'name rollNo class').sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStudentAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ studentId: req.params.studentId }).sort({ date: -1 });
    const total = attendance.length;
    const present = attendance.filter(a => a.status === 'present').length;
    const percentage = total > 0 ? ((present / total) * 100).toFixed(1) : 0;
    res.json({ attendance, total, present, absent: total - present, percentage });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const markAttendance = async (req, res) => {
  const { studentId, date, status } = req.body;
  if (!studentId || !date || !status) return res.status(400).json({ message: 'StudentId, date, and status are required' });
  try {
    const existing = await Attendance.findOne({ studentId, date });
    if (existing) {
      existing.status = status;
      await existing.save();
      return res.json(existing);
    }
    const attendance = await Attendance.create({ studentId, date, status });
    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const markBulkAttendance = async (req, res) => {
  const { date, records } = req.body;
  if (!date || !records || !Array.isArray(records)) return res.status(400).json({ message: 'Date and records array are required' });
  try {
    const results = [];
    for (const record of records) {
      const { studentId, status } = record;
      const existing = await Attendance.findOne({ studentId, date });
      if (existing) {
        existing.status = status;
        await existing.save();
        results.push(existing);
      } else {
        const att = await Attendance.create({ studentId, date, status });
        results.push(att);
      }
    }
    res.json({ message: `Attendance marked for ${results.length} students`, results });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteAttendance = async (req, res) => {
  try {
    const att = await Attendance.findByIdAndDelete(req.params.id);
    if (!att) return res.status(404).json({ message: 'Attendance record not found' });
    res.json({ message: 'Attendance record deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAttendance, getStudentAttendance, markAttendance, markBulkAttendance, deleteAttendance };
