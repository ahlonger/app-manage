const jwt = require('jsonwebtoken');
const { accessSecret } = require('../config/jwt');
const ApiError = require('../utils/apiError');
const prisma = require('../config/db');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'Access denied. No token provided.');
    }

    const token = authHeader.split(' ')[1];

    try {
      const decoded = jwt.verify(token, accessSecret);
      
      // Check if user still exists
      const user = await prisma.user.findUnique({
        where: { id: decoded.id },
      });

      if (!user) {
        throw new ApiError(401, 'Invalid token. User not found.');
      }

      req.user = decoded; // { id, email }
      next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new ApiError(401, 'Token expired.');
      }
      throw new ApiError(401, 'Invalid token.');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  authenticate,
};
