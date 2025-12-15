const { handleError } = require("../utils/responseHandler");

exports.isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return handleError(res, "Access denied. Admin only.", 403);
  }
  next();
};
