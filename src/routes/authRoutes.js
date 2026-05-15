const router = require('express').Router();
const authController = require('../controllers/authController');

router.get('/register', (req, res) => res.render('auth/register'));
router.post('/register', authController.register);

router.get('/login', (req, res) => res.render('auth/login'));
router.post('/login', authController.login);

module.exports = router;