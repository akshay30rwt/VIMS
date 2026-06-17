const eventService = require('../services/eventService');
const { sendSuccess } = require('../utils/apiResponse');

const listEvents = async (req, res, next) => {
  try {
    const result = await eventService.listEvents(req.query);
    sendSuccess(res, 200, result);
  } catch (err) {
    next(err);
  }
};

const getEvent = async (req, res, next) => {
  try {
    const event = await eventService.getEvent(req.params.id);
    sendSuccess(res, 200, { event });
  } catch (err) {
    next(err);
  }
};

const createEvent = async (req, res, next) => {
  try {
    const event = await eventService.createEvent(req.body, req.user._id);
    sendSuccess(res, 201, { event }, 'Event created successfully');
  } catch (err) {
    next(err);
  }
};

const updateEvent = async (req, res, next) => {
  try {
    const event = await eventService.updateEvent(req.params.id, req.body);
    sendSuccess(res, 200, { event }, 'Event updated');
  } catch (err) {
    next(err);
  }
};

const deleteEvent = async (req, res, next) => {
  try {
    await eventService.deleteEvent(req.params.id);
    sendSuccess(res, 200, {}, 'Event deleted');
  } catch (err) {
    next(err);
  }
};

module.exports = { listEvents, getEvent, createEvent, updateEvent, deleteEvent };
