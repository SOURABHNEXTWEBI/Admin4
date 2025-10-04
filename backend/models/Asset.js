const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  
  assetName: {
  type: String,
  required: true,
  trim: true,
  enum: ['Mobile', 'Laptop', 'PC', 'Headset']  // only allowed values
},
    
  employeeEmail: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  date: {
    type: Date,
    required: true
  },
  workingCondition: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  workingStatus: {
    type: String,
    enum: ['good', 'needs-repair', 'not-working'],
    default: 'good'
  },
  departmentName: {
    type: String,
    required: true,
    trim: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProjectHead',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Asset', assetSchema);


