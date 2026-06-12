const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  subject: { type: String, required: true },
  marks: { type: Number, required: true, min: 0, max: 100 },
  grade: { type: String },
  examType: { type: String, default: 'Mid-Term' }
}, { timestamps: true });

resultSchema.pre('save', function (next) {
  const m = this.marks;
  if (m >= 90) this.grade = 'A+';
  else if (m >= 80) this.grade = 'A';
  else if (m >= 70) this.grade = 'B';
  else if (m >= 60) this.grade = 'C';
  else if (m >= 50) this.grade = 'D';
  else this.grade = 'F';
  next();
});

module.exports = mongoose.model('Result', resultSchema);
