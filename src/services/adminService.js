const User = require('../models/User');
const Event = require('../models/Event');
const Signup = require('../models/Signup');
const AppError = require('../utils/AppError');

const getStats = async () => {
  const [
    totalVolunteers,
    totalEvents,
    totalSignups,
    upcomingEvents,
    hoursResult,
  ] = await Promise.all([
    User.countDocuments({ role: 'volunteer' }),
    Event.countDocuments(),
    Signup.countDocuments({ status: 'attended' }),
    Event.countDocuments({ status: 'upcoming' }),
    Signup.aggregate([{ $group: { _id: null, total: { $sum: '$hoursLogged' } } }]),
  ]);

  return {
    totalVolunteers,
    totalEvents,
    totalSignupsAttended: totalSignups,
    upcomingEvents,
    totalHoursLogged: hoursResult[0]?.total || 0,
  };
};

const getAllVolunteers = async ({ page = 1, limit = 20, search, isActive }) => {
  const filter = { role: 'volunteer' };
  if (search) filter.$or = [
    { name: new RegExp(search, 'i') },
    { email: new RegExp(search, 'i') },
  ];
  if (isActive !== undefined) filter.isActive = isActive === 'true';

  const skip = (Number(page) - 1) * Number(limit);
  const [volunteers, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(filter),
  ]);

  return { volunteers, total, page: Number(page), limit: Number(limit) };
};

const getVolunteerById = async (id) => {
  const volunteer = await User.findById(id);
  if (!volunteer) throw new AppError('Volunteer not found.', 404);
  return volunteer;
};

const toggleVolunteerStatus = async (id) => {
  const user = await User.findById(id);
  if (!user) throw new AppError('User not found.', 404);
  user.isActive = !user.isActive;
  await user.save();
  return user;
};

module.exports = { getStats, getAllVolunteers, getVolunteerById, toggleVolunteerStatus };
