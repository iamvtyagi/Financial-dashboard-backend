const userService = require('../services/user.service');
const { sendResponse } = require('../utils/response');

const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    return sendResponse(res, 200, true, 'Users retrieved successfully', users);
  } catch (error) {
    next(error);
  }
};

const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    const user = await userService.updateUser(id, { role });

    if (!user) {
      return sendResponse(res, 404, false, 'User not found');
    }

    return sendResponse(res, 200, true, 'User role updated successfully', user);
  } catch (error) {
    next(error);
  }
};

const updateUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    // Prevent admin from deactivating themselves if needed, but keeping it simple for now
    if (req.user._id.toString() === id) {
      return sendResponse(res, 400, false, 'Cannot change your own status');
    }

    const user = await userService.updateUser(id, { isActive });

    if (!user) {
      return sendResponse(res, 404, false, 'User not found');
    }

    return sendResponse(res, 200, true, 'User status updated successfully', user);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsers, updateUserRole, updateUserStatus };
