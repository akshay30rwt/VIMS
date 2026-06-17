const Signup = require('../models/Signup');
const Event = require('../models/Event');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { SIGNUP_STATUS, EVENT_STATUS } = require('../constants');

const joinEvent = async (volunteerId, eventId) => {
  const event = await Event.findById(eventId);
  if (!event) throw new AppError('Event not found.', 404);
  if (event.status !== EVENT_STATUS.UPCOMING) {
    throw new AppError('You can only register for upcoming events.', 400);
  }

  // Check capacity
  if (event.maxVolunteers !== null && event.signupCount >= event.maxVolunteers) {
    throw new AppError('This event is fully booked.', 400);
  }

  const existing = await Signup.findOne({ volunteer: volunteerId, event: eventId });
  if (existing) throw new AppError('You are already registered for this event.', 409);

  const signup = await Signup.create({ volunteer: volunteerId, event: eventId });

  // Increment signup count on event
  await Event.findByIdAndUpdate(eventId, { $inc: { signupCount: 1 } });

  return signup;
};

const cancelSignup = async (volunteerId, eventId) => {
  const signup = await Signup.findOne({ volunteer: volunteerId, event: eventId });
  if (!signup) throw new AppError('You are not registered for this event.', 404);
  if (signup.status === SIGNUP_STATUS.CANCELLED) {
    throw new AppError('Signup is already cancelled.', 400);
  }

  signup.status = SIGNUP_STATUS.CANCELLED;
  await signup.save();

  await Event.findByIdAndUpdate(eventId, { $inc: { signupCount: -1 } });

  return signup;
};

const getMySignups = async (volunteerId) => {
  return Signup.find({ volunteer: volunteerId })
    .populate('event', 'title location date duration status')
    .sort({ createdAt: -1 });
};

// Admin: get all volunteers for a specific event
const getEventVolunteers = async (eventId) => {
  const event = await Event.findById(eventId);
  if (!event) throw new AppError('Event not found.', 404);

  return Signup.find({ event: eventId })
    .populate('volunteer', 'name email phone skills')
    .sort({ createdAt: 1 });
};

// Admin: mark attendance and log hours
const markAttendance = async (signupId, { status, hoursLogged, notes }) => {
  const signup = await Signup.findById(signupId);
  if (!signup) throw new AppError('Signup record not found.', 404);

  if (status) signup.status = status;
  if (hoursLogged !== undefined) {
    // Update volunteer total hours
    const diff = hoursLogged - signup.hoursLogged;
    signup.hoursLogged = hoursLogged;
    await User.findByIdAndUpdate(signup.volunteer, { $inc: { totalHours: diff } });
  }
  if (notes) signup.notes = notes;

  await signup.save();
  return signup;
};

module.exports = { joinEvent, cancelSignup, getMySignups, getEventVolunteers, markAttendance };
