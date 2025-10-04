const express = require('express');
const { body } = require('express-validator');
const { adminLogin, projectHeadLogin } = require('../controllers/authController');
const validateRequest = require('../middleware/validation');

const router = express.Router();

// Admin Login
router.post('/admin/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 })
], validateRequest, adminLogin);

// Project Head Login
router.post('/projecthead/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 })
], validateRequest, projectHeadLogin);

module.exports = router;
