const express = require('express');
const { body } = require('express-validator');
const { createProject, getAllProjects, updateProjectStatus } = require('../controllers/projectController');
const { authenticateToken, requireRole } = require('../middleware/auth');
const validateRequest = require('../middleware/validation');

const router = express.Router();

// Create Project (Project Head only)
router.post('/', [
  authenticateToken,
  requireRole('projecthead'),
  body('title').notEmpty().trim(),
  body('description').notEmpty().trim(),
  body('employeeEmail').isEmail().normalizeEmail(),
  body('startDate').isISO8601(),
  body('endDate').isISO8601(),
  body('workingStatus').isIn(['pending', 'in-progress', 'completed'])
], validateRequest, createProject);

// Get all Projects (Admin and Project Head)
router.get('/', [
  authenticateToken
], getAllProjects);

// Update Project Status (Project Head only)
router.put('/:id', [
  authenticateToken,
  requireRole('projecthead'),
  body('workingStatus').isIn(['pending', 'in-progress', 'completed'])
], validateRequest, updateProjectStatus);

module.exports = router;
