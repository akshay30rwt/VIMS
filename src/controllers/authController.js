const authService = require('../services/authService');
const { sendSuccess } = require('../utils/apiResponse');

const formatUser = (user) => {
  const u = user.toObject ? user.toObject() : { ...user };
  delete u.password;
  return u;
};

const register = async (req, res, next) => {
  try {
    const { user, token } = await authService.register(req.body);
    sendSuccess(res, 201, { token, user: formatUser(user) }, 'Registration successful');
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { user, token } = await authService.login(req.body);
    sendSuccess(res, 200, { token, user: formatUser(user) }, 'Login successful');
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res, next) => {
  try {
    const user = await authService.getMe(req.user._id);
    sendSuccess(res, 200, { user: formatUser(user) });
  } catch (err) {
    next(err);
  }
};

const updateMe = async (req, res, next) => {
  try {
    const user = await authService.updateMe(req.user._id, req.body);
    sendSuccess(res, 200, { user: formatUser(user) }, 'Profile updated');
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe, updateMe };
