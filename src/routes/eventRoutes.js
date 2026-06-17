const express = require('express');
const router = express.Router();

const eventController = require('../controllers/eventController');
const signupController = require('../controllers/signupController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');
const { createEventValidator, updateEventValidator } = require('../validators/eventValidator');
const validate = require('../middleware/validate');

// Public
router.get('/', eventController.listEvents);
router.get('/:id', eventController.getEvent);

// Volunteer — sign up / cancel
router.post('/:eventId/join', protect, authorize('volunteer'), signupController.joinEvent);
router.delete('/:eventId/join', protect, authorize('volunteer'), signupController.cancelSignup);

// Admin — manage events
router.post(
  '/',
  protect,
  authorize('admin'),
  createEventValidator,
  validate,
  eventController.createEvent
);
router.patch(
  '/:id',
  protect,
  authorize('admin'),
  updateEventValidator,
  validate,
  eventController.updateEvent
);
router.delete('/:id', protect, authorize('admin'), eventController.deleteEvent);

// Admin — see volunteers for an event
router.get('/:eventId/volunteers', protect, authorize('admin'), signupController.getEventVolunteers);

module.exports = router;
