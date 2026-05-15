const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  // Tên sinh viên
  studentName: {
    type: String,
    required: true,
    trim: true
  },
  // Mã sinh viên
  studentCode: {
    type: String,
    required: true,
    trim: true
  },
  // Lớp học
  className: {
  type: String,
  required: true,
  trim: true
  },
  // Khoa
  faculty: {
    type: String,
    required: true,
    trim: true
  },
  // Tên môn học
  subject: {
    type: String,
    required: true,
    trim: true
  },

  // Điểm thành phần
  attendance: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },
  //Điểm thường xuyên
  regular: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },
  //Điểm giữa kỳ
  midterm: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },
  //Điểm cuối kỳ
  final: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },

  // Điểm tổng
  total: {
    type: Number,
    default: 0
  },

  // Xếp loại
  gradeLetter: {
    type: String,
    enum: ['A', 'B', 'C', 'D'],
    default: 'D'
  }

}, {
  timestamps: true //tự tạo createdAt, updatedAt
});

module.exports = mongoose.model('Grade', gradeSchema);