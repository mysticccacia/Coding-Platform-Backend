const redis = require('redis');

const redisClient = redis.createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-16494.crce182.ap-south-1-1.ec2.redns.redis-cloud.com',
        port: 16494
    }
});
    
// redisClient.connect().catch(console.error);

module.exports = redisClient;