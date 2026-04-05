const userService = require('../services/user.service');
const { sendResponse } = require('../utils/response');

const register = async (req, res, next) => {
  try {
    const { name, email, password, role, isActive } = req.body;

    const userExists = await userService.findUserByEmail(email);
    if (userExists) {
      return sendResponse(res, 400, false, 'User already exists');
    }

    const user = await userService.createUser({ name, email, password, role, isActive });

    return sendResponse(res, 201, true, 'User registered successfully', {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: userService.generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await userService.findUserByEmail(email);

    if (!user) {
      return sendResponse(res, 401, false, 'Invalid credentials');
    }

    if (!user.isActive) {
      return sendResponse(res, 403, false, 'User account is deactivated');
    }

    const isMatch = await userService.matchPassword(password, user.password);

    if (!isMatch) {
      return sendResponse(res, 401, false, 'Invalid credentials');
    }

    return sendResponse(res, 200, true, 'User logged in successfully', {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: userService.generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };
