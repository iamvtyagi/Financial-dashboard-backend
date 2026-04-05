const express = require('express');
const {
  getAllUsers,
  updateUserRole,
  updateUserStatus,
} = require('../controllers/user.controller');
const { protect } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const { validate } = require('../middlewares/validation.middleware');
const {
  updateUserRoleSchema,
  updateUserStatusSchema,
} = require('../utils/validators');
const { ROLES } = require('../utils/constants');

const router = express.Router();

// All user routes require authentication and ADMIN role
router.use(protect);
router.use(authorize(ROLES.ADMIN));

router.get('/', getAllUsers);
router.patch('/:id/role', validate(updateUserRoleSchema), updateUserRole);
router.patch('/:id/status', validate(updateUserStatusSchema), updateUserStatus);

module.exports = router;
