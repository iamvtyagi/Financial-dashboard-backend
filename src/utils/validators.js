const Joi = require('joi');
const { ROLES } = require('./constants');

const registerSchema = Joi.object({
  name: Joi.string().required().trim(),
  email: Joi.string().email().required().trim().lowercase(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid(ROLES.VIEWER, ROLES.ANALYST, ROLES.ADMIN).optional(),
  isActive: Joi.boolean().optional(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required().trim().lowercase(),
  password: Joi.string().required(),
});

const updateUserRoleSchema = Joi.object({
  role: Joi.string().valid(ROLES.VIEWER, ROLES.ANALYST, ROLES.ADMIN).required(),
});

const updateUserStatusSchema = Joi.object({
  isActive: Joi.boolean().required(),
});

// Records Validation
const createRecordSchema = Joi.object({
  amount: Joi.number().positive().required(),
  type: Joi.string().valid('INCOME', 'EXPENSE').required(),
  category: Joi.string().required(),
  date: Joi.date().iso().required(),
  note: Joi.string().allow('').optional(),
});

const updateRecordSchema = Joi.object({
  amount: Joi.number().positive().optional(),
  type: Joi.string().valid('INCOME', 'EXPENSE').optional(),
  category: Joi.string().optional(),
  date: Joi.date().iso().optional(),
  note: Joi.string().allow('').optional(),
});

module.exports = {
  registerSchema,
  loginSchema,
  updateUserRoleSchema,
  updateUserStatusSchema,
  createRecordSchema,
  updateRecordSchema,
};
