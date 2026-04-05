const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

const createUser = async (userData) => {
  const { name, email, password, role, isActive } = userData;

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const payload = {
    name,
    email,
    password: hashedPassword,
    role,
  };
  
  if (isActive !== undefined) {
    payload.isActive = isActive;
  }

  const user = await User.create(payload);

  return user;
};

const findUserByEmail = async (email) => {
  return await User.findOne({ email });
};

const findUserById = async (id) => {
  return await User.findById(id).select('-password');
};

const matchPassword = async (enteredPassword, userPassword) => {
  return await bcrypt.compare(enteredPassword, userPassword);
};

const getAllUsers = async () => {
  return await User.find({}).select('-password');
};

const updateUser = async (id, updateData) => {
  return await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  }).select('-password');
};

module.exports = {
  generateToken,
  createUser,
  findUserByEmail,
  findUserById,
  matchPassword,
  getAllUsers,
  updateUser,
};
