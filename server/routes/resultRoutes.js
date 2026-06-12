const express = require('express');
const router = express.Router();
const { getResults, getStudentResults, createResult, updateResult, deleteResult } = require('../controllers/resultController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, getResults);
router.get('/student/:studentId', protect, getStudentResults);
router.post('/', protect, adminOnly, createResult);
router.put('/:id', protect, adminOnly, updateResult);
router.delete('/:id', protect, adminOnly, deleteResult);

module.exports = router;
