const express = require('express');
const { body, param } = require('express-validator');
const auth = require('../middleware/auth');
const ownershipOrAdmin = require('../middleware/ownership');
const validate = require('../middleware/validate');
const { getById, updateById, softDeleteById } = require('../controllers/userController');

const router = express.Router();

router.get(
  '/:id',
  [param('id').isMongoId()],
  validate,
  auth,
  ownershipOrAdmin,
  getById
);

router.put(
  '/:id',
  [
    param('id').isMongoId(),
    body('firstName').optional().isString().trim().notEmpty(),
    body('lastName').optional().isString().trim().notEmpty(),
    body('email').optional().isEmail().normalizeEmail(),
  ],
  validate,
  auth,
  ownershipOrAdmin,
  updateById
);

router.delete(
  '/:id',
  [param('id').isMongoId()],
  validate,
  auth,
  ownershipOrAdmin,
  softDeleteById
);

module.exports = router;

