const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/db');
const ApiError = require('../utils/apiError');
const { accessSecret, refreshSecret, accessExpiration, refreshExpiration } = require('../config/jwt');

const registerUser = async (userData) => {
  const { name, email, password } = userData;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new ApiError(400, 'Email already in use');
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  const defaultAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      avatar: defaultAvatar,
    },
  });

  const payload = { id: user.id, email: user.email };
  const accessToken = jwt.sign(payload, accessSecret, { expiresIn: accessExpiration });
  const refreshToken = jwt.sign(payload, refreshSecret, { expiresIn: refreshExpiration });

  delete user.password;
  return { user, accessToken, refreshToken };
};

const loginUser = async (email, password) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const payload = { id: user.id, email: user.email };
  const accessToken = jwt.sign(payload, accessSecret, { expiresIn: accessExpiration });
  const refreshToken = jwt.sign(payload, refreshSecret, { expiresIn: refreshExpiration });

  delete user.password;
  return { user, accessToken, refreshToken };
};

const refreshAuthToken = async (token) => {
  try {
    const decoded = jwt.verify(token, refreshSecret);
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) {
      throw new ApiError(401, 'Invalid refresh token');
    }

    const payload = { id: user.id, email: user.email };
    const newAccessToken = jwt.sign(payload, accessSecret, { expiresIn: accessExpiration });
    const newRefreshToken = jwt.sign(payload, refreshSecret, { expiresIn: refreshExpiration });

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
  } catch (error) {
    throw new ApiError(401, 'Invalid or expired refresh token');
  }
};

module.exports = {
  registerUser,
  loginUser,
  refreshAuthToken,
};
