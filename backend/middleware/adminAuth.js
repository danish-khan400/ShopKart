import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  const token = req.cookies.adminToken;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized Admin",
    });
  }

  try {
    const decoded = jwt.verify(token, "admin_secret_key");
    req.admin = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default adminAuth;