const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
  message: 'Too many login attempts, please try again later'
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please slow down'
});

const swipeLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30, // 30 swipes per minute
  message: 'Slow down with the swiping!'
});

module.exports = { authLimiter, apiLimiter, swipeLimiter };