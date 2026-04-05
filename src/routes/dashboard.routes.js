const express = require('express');
const { getDashboardSummary } = require('../controllers/dashboard.controller');
const { protect } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.use(protect);
// Dashboard accessible by ANALYST and ADMIN
router.use(authorize(ROLES.ANALYST, ROLES.ADMIN));

router.get('/summary', getDashboardSummary);

module.exports = router;
