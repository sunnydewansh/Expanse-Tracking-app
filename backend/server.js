const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB initial connection error:', err));

mongoose.connection.on('error', err => {
    console.error('MongoDB runtime connection error:', err);
});

// Routes
app.use('/api/transactions', require('./routes/transactions'));

app.get('/', (req, res) => {
    res.send('Expense Tracker API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
