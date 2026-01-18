const jwt = require('jsonwebtoken');
const User = require('../models/user');

const isAdmin = async (req, res, next) => {
  try {
    // Get token from cookies
    const token = req.cookies?.token;
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized: Token not provided in cookies' });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
     if (!decoded || !decoded._id) {
      return res.status(403).json({ message: 'Invalid token payload' });
    }

    //fetch user from the DB
    const user = await User.findById(decoded._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check role
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied: Admins only' });
    }

    // Attach user to request
    req.user = user;
    req.userID = user._id;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid or expired token', error: err.message });
  }
};

module.exports = isAdmin;
