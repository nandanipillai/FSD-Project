const express = require('express');
const router = express.Router();
const { getTeachers, getTeacherById, createTeacher, updateTeacher, deleteTeacher } = require('../controllers/teacherController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, getTeachers);
router.get('/:id', protect, getTeacherById);
router.post('/', protect, adminOnly, createTeacher);
router.put('/:id', protect, adminOnly, updateTeacher);
router.delete('/:id', protect, adminOnly, deleteTeacher);

module.exports = router;
