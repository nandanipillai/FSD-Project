const express = require('express');
const router = express.Router();
const { getAttendance, getStudentAttendance, markAttendance, markBulkAttendance, deleteAttendance } = require('../controllers/attendanceController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, getAttendance);
router.get('/student/:studentId', protect, getStudentAttendance);
router.post('/', protect, adminOnly, markAttendance);
router.post('/bulk', protect, adminOnly, markBulkAttendance);
router.delete('/:id', protect, adminOnly, deleteAttendance);

module.exports = router;
