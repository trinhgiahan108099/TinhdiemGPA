const User = require('../models/User');
const bcrypt = require('bcrypt');
const { generateToken } = require('../helpers/jwt');
const { userSchema } = require('../helpers/validate');

exports.register = async (req, res) => {
  const { error } = userSchema.validate(req.body);
  if (error) return res.send(error.details[0].message);

  const hashed = await bcrypt.hash(req.body.password, 10);

  const user = new User({
    email: req.body.email,
    password: hashed
  });

  await user.save();
  res.redirect('/login');
};

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.send('User not found');

  const valid = await bcrypt.compare(req.body.password, user.password);
  if (!valid) return res.send('Wrong password');

  const token = generateToken(user);
  res.cookie('token', token);
  res.redirect('/grades');
};