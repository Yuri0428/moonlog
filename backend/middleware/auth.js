const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Only lets a request through if it carries a valid login token.
async function protect(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Please sign in.' });
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: 'Your session has ended. Please sign in again.' });
  }

  try {
    req.user = await User.findById(payload.id);
  } catch (err) {
    return next(err);
  }
  if (!req.user) return res.status(401).json({ message: 'This account no longer exists.' });
  next();
}

module.exports = { protect };
