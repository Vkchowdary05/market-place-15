const jwt = require('jsonwebtoken');

// JWT_SECRET must be set in environment variables for production
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET && process.env.NODE_ENV === 'production') {
  throw new Error('JWT_SECRET environment variable is required in production');
}
// Fallback only for development
const JWT_SECRET_FINAL = JWT_SECRET || 'dev-secret-key-change-in-production';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';

const generateToken = (payload, expiresIn = null) => {
  return jwt.sign(payload, JWT_SECRET_FINAL, { expiresIn: expiresIn || JWT_EXPIRE });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET_FINAL);
  } catch (error) {
    return null;
  }
};

module.exports = {
  generateToken,
  verifyToken
};
