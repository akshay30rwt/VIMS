const { body } = require('express-validator');

const createEventValidator = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('location').trim().notEmpty().withMessage('Location is required'),
  body('date').isISO8601().withMessage('Valid date is required (ISO 8601)'),
  body('duration')
    .isFloat({ min: 0.5 })
    .withMessage('Duration must be at least 0.5 hours'),
  body('maxVolunteers')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Max volunteers must be a positive integer'),
  body('requiredSkills').optional().isArray().withMessage('Skills must be an array'),
];

const updateEventValidator = [
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  body('description').optional().trim().notEmpty(),
  body('location').optional().trim().notEmpty(),
  body('date').optional().isISO8601().withMessage('Valid date required'),
  body('duration').optional().isFloat({ min: 0.5 }),
  body('status')
    .optional()
    .isIn(['upcoming', 'ongoing', 'completed', 'cancelled'])
    .withMessage('Invalid status'),
];

module.exports = { createEventValidator, updateEventValidator };
