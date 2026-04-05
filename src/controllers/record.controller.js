const recordService = require('../services/record.service');
const { sendResponse } = require('../utils/response');

const createRecord = async (req, res, next) => {
  try {
    const recordData = {
      ...req.body,
      userId: req.user._id,
    };

    const record = await recordService.createRecord(recordData);
    return sendResponse(res, 201, true, 'Record created successfully', record);
  } catch (error) {
    next(error);
  }
};

const getRecords = async (req, res, next) => {
  try {
    const filters = req.query; // Contains type, category, startDate, endDate
    const records = await recordService.getRecords(filters);
    return sendResponse(res, 200, true, 'Records retrieved successfully', records);
  } catch (error) {
    next(error);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const record = await recordService.updateRecord(id, updateData);

    if (!record) {
      return sendResponse(res, 404, false, 'Record not found');
    }

    return sendResponse(res, 200, true, 'Record updated successfully', record);
  } catch (error) {
    next(error);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    const { id } = req.params;

    const record = await recordService.softDeleteRecord(id);

    if (!record) {
      return sendResponse(res, 404, false, 'Record not found');
    }

    return sendResponse(res, 200, true, 'Record deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};
