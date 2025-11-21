const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true }, 
  email: { type: String, required: true, unique: true },
  hiredAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Employee', employeeSchema);
