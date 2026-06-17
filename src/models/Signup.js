const mongoose = require('mongoose');
const { SIGNUP_STATUS } = require('../constants');

const signupSchema = new mongoose.Schema(
  {
    volunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(SIGNUP_STATUS),
      default: SIGNUP_STATUS.REGISTERED,
    },
    hoursLogged: {
      type: Number,
      default: 0,
    },
    notes: {
      type: String,
      maxlength: [300, 'Notes cannot exceed 300 characters'],
    },
  },
  { timestamps: true }
);

// A volunteer can only sign up to an event once
signupSchema.index({ volunteer: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('Signup', signupSchema);
