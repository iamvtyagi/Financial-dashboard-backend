const express = require('express');
const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require('../controllers/record.controller');
const { protect } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const { validate } = require('../middlewares/validation.middleware');
const {
  createRecordSchema,
  updateRecordSchema,
} = require('../utils/validators');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.use(protect);

router.post(
  '/',
  authorize(ROLES.ADMIN),
  validate(createRecordSchema),
  createRecord
);

// All authenticated roles (VIEWER, ANALYST, ADMIN) can get records based on the table
router.get('/', getRecords);

router.put(
  '/:id',
  authorize(ROLES.ADMIN),
  validate(updateRecordSchema),
  updateRecord
);

router.delete('/:id', authorize(ROLES.ADMIN), deleteRecord);

module.exports = router;
