const express = require('express');
const router = express.Router();
const gradeController = require('../controllers/gradeController');

router.get('/', gradeController.list);
router.post('/add', gradeController.create);
router.get('/delete/:id', gradeController.delete);

module.exports = router;