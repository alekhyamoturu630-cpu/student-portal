const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rollNumber: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    department: { type: String, required: true },
    gpa: { type: Number, default: 0.0 }
}, { timestamps: true }); // Automatically tracks when a student record is added or updated

module.exports = mongoose.model('Student', studentSchema);