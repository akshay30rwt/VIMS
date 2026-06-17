const User = require('../models/User');
const AppError = require('../utils/AppError');
const { signToken } = require('../utils/tokenUtils');

const register = async (data) => {
  const existing = await User.findOne({ email: data.email });
  if (existing) throw new AppError('Email is already registered.', 409);

  const user = await User.create(data);
  const token = signToken({ id: user._id, role: user.role });

  return { user, token };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password.', 401);
  }
  if (!user.isActive) {
    throw new AppError('Your account has been deactivated. Contact support.', 403);
  }

  const token = signToken({ id: user._id, role: user.role });
  return { user, token };
};

const getMe = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new AppError('User not found.', 404);
  return user;
};

const updateMe = async (userId, updates) => {
  // Prevent role and password changes via this route
  const forbidden = ['role', 'password', 'isActive'];
  forbidden.forEach((f) => delete updates[f]);

  const user = await User.findByIdAndUpdate(userId, updates, {
    new: true,
    runValidators: true,
  });
  return user;
};

module.exports = { register, login, getMe, updateMe };
