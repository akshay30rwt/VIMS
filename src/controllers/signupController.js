const signupService = require('../services/signupService');
const { sendSuccess } = require('../utils/apiResponse');

const joinEvent = async (req, res, next) => {
  try {
    const signup = await signupService.joinEvent(req.user._id, req.params.eventId);
    sendSuccess(res, 201, { signup }, 'Successfully registered for the event');
  } catch (err) {
    next(err);
  }
};

const cancelSignup = async (req, res, next) => {
  try {
    const signup = await signupService.cancelSignup(req.user._id, req.params.eventId);
    sendSuccess(res, 200, { signup }, 'Registration cancelled');
  } catch (err) {
    next(err);
  }
};

const getMySignups = async (req, res, next) => {
  try {
    const signups = await signupService.getMySignups(req.user._id);
    sendSuccess(res, 200, { signups, count: signups.length });
  } catch (err) {
    next(err);
  }
};

const getEventVolunteers = async (req, res, next) => {
  try {
    const volunteers = await signupService.getEventVolunteers(req.params.eventId);
    sendSuccess(res, 200, { volunteers, count: volunteers.length });
  } catch (err) {
    next(err);
  }
};

const markAttendance = async (req, res, next) => {
  try {
    const signup = await signupService.markAttendance(req.params.signupId, req.body);
    sendSuccess(res, 200, { signup }, 'Attendance updated');
  } catch (err) {
    next(err);
  }
};

module.exports = { joinEvent, cancelSignup, getMySignups, getEventVolunteers, markAttendance };
