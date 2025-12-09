const jwt = require("jsonwebtoken");
const { handleError } = require("../utils/responseHandler");

exports.verifyToken = (req, res, next) => {
  try {
    // Token header format: Authorization: Bearer <token>
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return handleError(res, "No token provided or invalid format", 401);
    }

    const token = authHeader.split(" ")[1];

    // Verify token
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return handleError(res, "Invalid or expired token", 403);
      }

      // Attach decoded user info to request object
      req.user = decoded;
      next(); // move to next middleware or controller
    });
  } catch (error) {
    console.error("Token verification error:", error);
    return handleError(res, "Server error during authentication", 500);
  }
};
