const AppError = require('../utils/AppError');
const { verifyToken } = require('../utils/tokenUtils');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    // 1. Extract token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('Authentication required. Please log in.', 401));
    }

    const token = authHeader.split(' ')[1];

    // 2. Verify token
    let decoded;
    try {
      decoded = verifyToken(token);
    } catch {
      return next(new AppError('Invalid or expired token. Please log in again.', 401));
    }

    // 3. Check user still exists and is active
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
      return next(new AppError('The user belonging to this token no longer exists.', 401));
    }
    if (!currentUser.isActive) {
      return next(new AppError('Your account has been deactivated. Contact support.', 403));
    }

    // 4. Attach user to request
    req.user = currentUser;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { protect };
