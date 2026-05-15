const Grade = require('../models/Grade');

// DANH SÁCH
exports.list = async () => {
  const grades = await Grade.find({});// Lấy tất cả điểm
  // Tính GPA 
  const gpa =
    grades.length > 0
      ? (
          grades.reduce((sum, g) => sum + (Number(g.total) || 0), 0) / grades.length
        ).toFixed(2)
      : 0;
  // Tính GPA 4.0
  const gpa4 =
    grades.length > 0
      ? (
          grades.reduce((sum, g) => {
            const total = Number(g.total) || 0;

            let point4 = 1;
            if (total >= 8.5) point4 = 4;
            else if (total >= 7) point4 = 3;
            else if (total >= 5.5) point4 = 2;

            return sum + point4;
          }, 0) / grades.length
        ).toFixed(2)
      : 0;

  return { grades, gpa, gpa4 };
};


// THÊM 
exports.create = async (data) => {

  const attendance = Number(data.attendance || 0);
  const regular = Number(data.regular || 0);
  const midterm = Number(data.midterm || 0);
  const final = Number(data.final || 0);

  const total = Number((
    attendance * 0.1 +
    regular * 0.25 +
    midterm * 0.15 +
    final * 0.5
  ).toFixed(2));

  let gradeLetter = 'D';
  if (total >= 8.5) gradeLetter = 'A';
  else if (total >= 7) gradeLetter = 'B';
  else if (total >= 5.5) gradeLetter = 'C';

  const grade = new Grade({
    subject: data.subject || '',

    studentName: data.studentName || '',
    studentCode: data.studentCode || '',
    className: data.className || '',
    faculty: data.faculty || '',

    attendance,
    regular,
    midterm,
    final,
    total,
    gradeLetter
  });

  return await grade.save();// Lưu vào DB
};


// XÓA
exports.delete = async (id) => {
  return await Grade.findByIdAndDelete(id);// Xóa theo ID
};