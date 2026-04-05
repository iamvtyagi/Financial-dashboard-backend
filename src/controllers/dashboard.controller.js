const dashboardService = require('../services/dashboard.service');
const { sendResponse } = require('../utils/response');

const getDashboardSummary = async (req, res, next) => {
  try {
    const summary = await dashboardService.getDashboardSummary();
    return sendResponse(res, 200, true, 'Dashboard summary retrieved successfully', summary);
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardSummary };
