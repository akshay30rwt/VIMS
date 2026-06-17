const express = require('express');
const router = express.Router();

const signupController = require('../controllers/signupController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');

// Volunteer — see my event registrations
router.get('/my', protect, authorize('volunteer'), signupController.getMySignups);

// Admin — mark attendance for a specific signup record
router.patch('/:signupId/attendance', protect, authorize('admin'), signupController.markAttendance);

module.exports = router;
