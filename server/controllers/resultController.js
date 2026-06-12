const Result = require('../models/Result');

const getResults = async (req, res) => {
  try {
    const { studentId } = req.query;
    const filter = studentId ? { studentId } : {};
    const results = await Result.find(filter).populate('studentId', 'name rollNo class').sort({ createdAt: -1 });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStudentResults = async (req, res) => {
  try {
    const results = await Result.find({ studentId: req.params.studentId }).sort({ subject: 1 });
    const total = results.length;
    const avgMarks = total > 0 ? (results.reduce((sum, r) => sum + r.marks, 0) / total).toFixed(1) : 0;
    res.json({ results, total, avgMarks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createResult = async (req, res) => {
  const { studentId, subject, marks, examType } = req.body;
  if (!studentId || !subject || marks === undefined) return res.status(400).json({ message: 'StudentId, subject, and marks are required' });
  if (marks < 0 || marks > 100) return res.status(400).json({ message: 'Marks must be between 0 and 100' });
  try {
    const result = await Result.create({ studentId, subject, marks, examType });
    const populated = await Result.findById(result._id).populate('studentId', 'name rollNo class');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateResult = async (req, res) => {
  try {
    const result = await Result.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('studentId', 'name rollNo class');
    if (!result) return res.status(404).json({ message: 'Result not found' });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteResult = async (req, res) => {
  try {
    const result = await Result.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ message: 'Result not found' });
    res.json({ message: 'Result deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getResults, getStudentResults, createResult, updateResult, deleteResult };
