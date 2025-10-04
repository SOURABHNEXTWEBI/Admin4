const express = require('express');
const { body } = require('express-validator');
const { createAsset, getAllAssets } = require('../controllers/assetController');
const { authenticateToken, requireRole } = require('../middleware/auth');
const validateRequest = require('../middleware/validation');

const router = express.Router();

// Create Asset (Project Head only)
router.post('/', [
  authenticateToken,
  requireRole('projecthead'),
  // body('assetName').notEmpty().trim(),

  body('assetName')
  .notEmpty()
  .withMessage('Asset name is required')
  .isIn(['Mobile', 'Laptop', 'PC', 'Headset'])
  .withMessage('Invalid asset type')
  .trim(),
  body('employeeEmail').isEmail().normalizeEmail(),
  body('date').isISO8601(),
  body('workingCondition').notEmpty().trim(),
  body('description').optional().isString().trim(),
  body('workingStatus').isIn(['good', 'needs-repair', 'not-working']),
  body('departmentName').notEmpty().trim()
], validateRequest, createAsset);

// Get all Assets (Admin and Project Head)
router.get('/', [
  authenticateToken
], getAllAssets);

module.exports = router;


