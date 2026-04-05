const Record = require('../models/record.model');

const getDashboardSummary = async () => {
  const matchBase = { isDeleted: false };

  // 1. Total Income & Expense & Net Balance
  const totalStats = await Record.aggregate([
    { $match: matchBase },
    {
      $group: {
        _id: null,
        totalIncome: {
          $sum: {
            $cond: [{ $eq: ['$type', 'INCOME'] }, '$amount', 0],
          },
        },
        totalExpense: {
          $sum: {
            $cond: [{ $eq: ['$type', 'EXPENSE'] }, '$amount', 0],
          },
        },
      },
    },
  ]);

  const income = totalStats[0]?.totalIncome || 0;
  const expense = totalStats[0]?.totalExpense || 0;
  const netBalance = income - expense;

  // 2. Category Breakdown
  // Can be filtered by Expense only if desired, but let's just group by all categories
  const categoryStats = await Record.aggregate([
    { $match: matchBase },
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
      },
    },
  ]);

  const categoryBreakdown = {};
  categoryStats.forEach((stat) => {
    categoryBreakdown[stat._id] = stat.total;
  });

  // 3. Recent Transactions (last 5)
  const recentTransactions = await Record.find(matchBase)
    .sort({ date: -1 })
    .limit(5)
    .populate('userId', 'name email');

  // 4. Monthly Trend (e.g., last 6 or 12 months)
  const monthlyTrend = await Record.aggregate([
    { $match: matchBase },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
        },
        income: {
          $sum: {
            $cond: [{ $eq: ['$type', 'INCOME'] }, '$amount', 0],
          },
        },
        expense: {
          $sum: {
            $cond: [{ $eq: ['$type', 'EXPENSE'] }, '$amount', 0],
          },
        },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  return {
    totalIncome: income,
    totalExpense: expense,
    netBalance,
    categoryBreakdown,
    recentTransactions,
    monthlyTrend,
  };
};

module.exports = { getDashboardSummary };
