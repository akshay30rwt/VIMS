const Event = require('../models/Event');
const Signup = require('../models/Signup');
const AppError = require('../utils/AppError');

const listEvents = async (query) => {
  const {
    search,
    status,
    location,
    skill,
    page = 1,
    limit = 10,
    sort = 'date',
  } = query;

  const filter = {};

  if (search) {
    filter.$text = { $search: search };
  }
  if (status) filter.status = status;
  if (location) filter.location = new RegExp(location, 'i');
  if (skill) filter.requiredSkills = { $in: [new RegExp(skill, 'i')] };

  const skip = (Number(page) - 1) * Number(limit);

  const sortMap = {
    date: { date: 1 },
    date_desc: { date: -1 },
    newest: { createdAt: -1 },
  };
  const sortBy = sortMap[sort] || { date: 1 };

  const [events, total] = await Promise.all([
    Event.find(filter)
      .sort(sortBy)
      .skip(skip)
      .limit(Number(limit))
      .populate('createdBy', 'name email'),
    Event.countDocuments(filter),
  ]);

  return { events, total, page: Number(page), limit: Number(limit) };
};

const getEvent = async (id) => {
  const event = await Event.findById(id).populate('createdBy', 'name email');
  if (!event) throw new AppError('Event not found.', 404);
  return event;
};

const createEvent = async (data, adminId) => {
  const event = await Event.create({ ...data, createdBy: adminId });
  return event;
};

const updateEvent = async (id, updates) => {
  const event = await Event.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
  if (!event) throw new AppError('Event not found.', 404);
  return event;
};

const deleteEvent = async (id) => {
  const event = await Event.findByIdAndDelete(id);
  if (!event) throw new AppError('Event not found.', 404);
  // Also remove all signups for this event
  await Signup.deleteMany({ event: id });
};

module.exports = { listEvents, getEvent, createEvent, updateEvent, deleteEvent };
