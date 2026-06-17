const adminService = require('../services/adminService');
const { sendSuccess } = require('../utils/apiResponse');

const getStats = async (req, res, next) => {
  try {
    const stats = await adminService.getStats();
    sendSuccess(res, 200, { stats });
  } catch (err) {
    next(err);
  }
};

const getAllVolunteers = async (req, res, next) => {
  try {
    const result = await adminService.getAllVolunteers(req.query);
    sendSuccess(res, 200, result);
  } catch (err) {
    next(err);
  }
};

const getVolunteerById = async (req, res, next) => {
  try {
    const volunteer = await adminService.getVolunteerById(req.params.id);
    sendSuccess(res, 200, { volunteer });
  } catch (err) {
    next(err);
  }
};

const toggleVolunteerStatus = async (req, res, next) => {
  try {
    const user = await adminService.toggleVolunteerStatus(req.params.id);
    const msg = user.isActive ? 'Volunteer activated' : 'Volunteer deactivated';
    sendSuccess(res, 200, { user }, msg);
  } catch (err) {
    next(err);
  }
};

module.exports = { getStats, getAllVolunteers, getVolunteerById, toggleVolunteerStatus };
