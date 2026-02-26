const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: [true, 'Please add some text'],
        trim: true
    },
    amount: {
        type: Number,
        required: [true, 'Please add a positive or negative number']
    },
    category: {
        type: String,
        required: [true, 'Please select a category'],
        enum: ['Business', 'Entertainment', 'Food', 'Health', 'Housing', 'Investment', 'Other', 'Salary', 'Transport']
    },
    type: {
        type: String,
        required: true,
        enum: ['income', 'expense']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Transaction', transactionSchema);
