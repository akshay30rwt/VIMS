const AppError = require('../utils/AppError');

/**
 * Restrict access to specified roles.
 * Usage: authorize('admin')  or  authorize('admin', 'volunteer')
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError(
          `Access denied. This action requires one of: [${roles.join(', ')}]`,
          403
        )
      );
    }
    next();
  };
};

module.exports = { authorize };
