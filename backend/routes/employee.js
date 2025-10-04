const express = require('express');
const { body } = require('express-validator');
const { createEmployee, getAllEmployees } = require('../controllers/employeeController');
const { authenticateToken, requireRole } = require('../middleware/auth');
const validateRequest = require('../middleware/validation');

const router = express.Router();

// Create Employee (Project Head only)
router.post('/', [
  authenticateToken,
  requireRole('projecthead'),
  body('name').notEmpty().trim(),
  body('email').isEmail().normalizeEmail(),
  body('phone').notEmpty().trim(),
  body('city').notEmpty().trim(),
  body('password').isLength({ min: 6 })
], validateRequest, createEmployee);

// Get all Employees (Project Head only)
router.get('/', [
  authenticateToken,
  requireRole('projecthead')
], getAllEmployees);

module.exports = router;
