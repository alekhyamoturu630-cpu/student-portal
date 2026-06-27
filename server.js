const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Handles port-sharing security

const app = express();
const PORT = 5000;

// 1. MIDDLEWARE
app.use(express.json());
app.use(cors()); // Enables your React frontend (port 3000) to talk to this backend (port 5000)

// 2. MONGOOSE DATABASE CONNECTION
mongoose.connect('mongodb://127.0.0.1:27017/student_portal')
    .then(() => console.log('✅ Connected successfully to MongoDB'))
    .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// 3. IMPORT & LINK STUDENT ROUTES
const studentRoutes = require('./routes/studentRoutes');
app.use('/api/students', studentRoutes);

// 4. BASE ROOT ROUTE (For checking if server is alive)
app.get('/', (req, res) => {
    res.send('Student Portal Backend Server is running smoothly!');
});

// 5. START SERVER LISTENING
app.listen(PORT, () => {
    console.log(`🚀 Server is listening perfectly on Port ${PORT}`);
});