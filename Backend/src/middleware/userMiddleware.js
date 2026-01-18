const redisClient = require("../config/redisClient");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const verifyUser = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    console.log("Token not found in cookie");
    return res.status(401).json({ error: "No token" });
  }

  try {
    // check blacklist
    const isBlacklisted = await redisClient.get(`blacklist:${token}`);
    if (isBlacklisted) {
      console.log("Token is blacklisted");
      return res.status(401).json({ error: "Token is blacklisted" });
    }

    //verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //Attach user ID to request
    req.userID = decoded._id;

    //Attach full user Object from DB here
    const user = await User.findById(decoded._id);
    if (!user) return res.status(401).json({ error: "User not found" });

    req.user = user; // ✅ this is now full Mongoose user doc
    next();
  } catch (err) {
    res.status(403).json({ error: "Invalid token" });
  }
};

module.exports = verifyUser;
