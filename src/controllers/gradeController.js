const gradeService = require('../services/gradeService');
const { gradeSchema } = require('../helpers/validate');


// DANH SÁCH
exports.list = async (req, res) => {

  const { grades, gpa, gpa4 } = await gradeService.list();

  res.render('grades/index', {
    grades,
    gpa,
    gpa4
  });
};


// THÊM
exports.create = async (req, res) => {

  const { error } = gradeSchema.validate(req.body);
  if (error) return res.send(error.details[0].message);

  await gradeService.create(req.body);

  res.redirect('/grades');
};


// XÓA
exports.delete = async (req, res) => {
  try {
    await gradeService.delete(req.params.id);
  } catch (err) {
    console.log(err);
  }
  res.redirect('/grades');
};