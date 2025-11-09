const jwt = require("jsonwebtoken");

const isAuth = (req, res, next) => {
  try {
    const token = req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Please log in again.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // Attach user data to request object
    req.user = decoded; // Now available in routes as req.user.userId or req.user.role

    next();
  } catch (error) {
    console.error("JWT Verification Error:", error.message);

    // Handle specific JWT errors more gracefully
    const message =
      error.name === "TokenExpiredError"
        ? "Session expired. Please log in again."
        : "Invalid token. Please log in again.";

    return res.status(401).json({
      success: false,
      message,
    });
  }
};

module.exports = isAuth;
