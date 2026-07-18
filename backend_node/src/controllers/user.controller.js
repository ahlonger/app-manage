const userService = require('../services/user.service');
const { sendResponse } = require('../utils/response');

const getProfile = async (req, res, next) => {
  try {
    const user = await userService.getUserProfile(req.user.id);
    return sendResponse(res, 200, 'User profile fetched successfully', user);
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const user = await userService.updateUserProfile(req.user.id, req.body);
    return sendResponse(res, 200, 'User profile updated successfully', user);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
};
