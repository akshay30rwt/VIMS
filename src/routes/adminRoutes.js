const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');

// All admin routes are protected + admin-only
router.use(protect, authorize('admin'));

router.get('/stats', adminController.getStats);
router.get('/volunteers', adminController.getAllVolunteers);
router.get('/volunteers/:id', adminController.getVolunteerById);
router.patch('/volunteers/:id/toggle', adminController.toggleVolunteerStatus);

module.exports = router;
