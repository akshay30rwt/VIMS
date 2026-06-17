const mongoose = require('mongoose');
const { EVENT_STATUS } = require('../constants');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    duration: {
      type: Number, // in hours
      required: [true, 'Duration (hours) is required'],
      min: [0.5, 'Duration must be at least 0.5 hours'],
    },
    requiredSkills: [{ type: String, trim: true }],
    maxVolunteers: {
      type: Number,
      default: null, // null = unlimited
    },
    status: {
      type: String,
      enum: Object.values(EVENT_STATUS),
      default: EVENT_STATUS.UPCOMING,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    // Virtual-friendly: how many have signed up
    signupCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Index for searching
eventSchema.index({ title: 'text', description: 'text', location: 'text' });
eventSchema.index({ date: 1, status: 1 });

module.exports = mongoose.model('Event', eventSchema);
