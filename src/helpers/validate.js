// Import thư viện Joi để validate dữ liệu
const Joi = require('joi');


// Schema validate cho đăng ký / đăng nhập
const userSchema = Joi.object({
  email: Joi.string().email().required(),   // email phải đúng định dạng
  password: Joi.string().min(6).required()  // password tối thiểu 6 ký tự
});


// Schema validate cho nhập điểm
const gradeSchema = Joi.object({
  studentName: Joi.string().required(),
  studentCode: Joi.string().required(),
  className: Joi.string().required(),
  faculty: Joi.string().required(),
  subject: Joi.string().required(),           // tên môn học
  attendance: Joi.number().min(0).max(10).required(), // chuyên cần
  regular: Joi.number().min(0).max(10).required(),    // thường xuyên
  midterm: Joi.number().min(0).max(10).required(),    // giữa kỳ
  final: Joi.number().min(0).max(10).required()       // cuối kỳ
});


// Export cả 2 schema
module.exports = { userSchema, gradeSchema };