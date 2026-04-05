const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ['INCOME', 'EXPENSE'],
      required: true,
      index: true, // index for filtering by type
    },
    category: {
      type: String,
      required: true,
      index: true, // index for filtering by category
    },
    date: {
      type: Date,
      required: true,
      index: true, // index for filtering by date range
    },
    note: {
      type: String,
      trim: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes if needed (e.g., date and type)
// recordSchema.index({ date: -1, type: 1 });

const Record = mongoose.model('Record', recordSchema);
module.exports = Record;
