const express = require('express');
const { body } = require('express-validator');
const { createProjectHead, getAllProjectHeads } = require('../controllers/projectHeadController');
const { authenticateToken, requireRole } = require('../middleware/auth');
const validateRequest = require('../middleware/validation');

const router = express.Router();

// Create Project Head (Admin only)
router.post('/', [
  authenticateToken,
  requireRole('admin'),
  body('name').notEmpty().trim(),
  body('email').isEmail().normalizeEmail(),
  body('phone').notEmpty().trim(),
  body('city').notEmpty().trim(),
  body('password').isLength({ min: 6 })
], validateRequest, createProjectHead);

// Get all Project Heads (Admin only)
router.get('/', [
  authenticateToken,
  requireRole('admin')
], getAllProjectHeads);

module.exports = router;
