const redisClient = require('../config/redisClient'); // your configured redis client

const submissionRateLimiter = async (req, res, next) => {
  try {
    const userId = req.user._id.toString(); // Assuming you're using JWT auth and user is attached to req

    const redisKey = `submission_rate:${userId}`;
    const cooldown = 10; // 10 seconds

    const lastSubmission = await redisClient.get(redisKey);

    if (lastSubmission) {
      const ttl = await redisClient.ttl(redisKey);
      return res.status(429).json({ 
        error: `Rate limit exceeded. Please wait ${ttl} seconds before submitting again.` 
      });
    }

    // Allow submission, set key with expiry
    await redisClient.set(redisKey, '1', 'EX', cooldown);
    next();
  } catch (err) {
    console.error('Rate limiter error:', err);
    return res.status(500).json({ error: 'Server error in rate limiter.' });
  }
};

module.exports = submissionRateLimiter;