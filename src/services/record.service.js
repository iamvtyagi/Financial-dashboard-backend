const Record = require('../models/record.model');

const createRecord = async (recordData) => {
  return await Record.create(recordData);
};

const getRecords = async (queryFilters) => {
  const { type, category, startDate, endDate } = queryFilters;
  
  // Base query: do not fetch soft deleted records
  const query = { isDeleted: false };

  if (type) query.type = type.toUpperCase();
  if (category) query.category = category;
  
  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  return await Record.find(query).populate('userId', 'name email').sort({ date: -1 });
};

const getRecordById = async (id) => {
  return await Record.findOne({ _id: id, isDeleted: false });
};

const updateRecord = async (id, updateData) => {
  return await Record.findOneAndUpdate(
    { _id: id, isDeleted: false },
    updateData,
    { new: true, runValidators: true }
  );
};

const softDeleteRecord = async (id) => {
  return await Record.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );
};

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  softDeleteRecord,
};
