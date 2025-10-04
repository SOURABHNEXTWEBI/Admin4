const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Import database connection
const connectDB = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
const projectHeadRoutes = require('./routes/projectHead');
const employeeRoutes = require('./routes/employee');
const projectRoutes = require('./routes/project');
const assetRoutes = require('./routes/asset');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api', authRoutes);
app.use('/api/projecthead', projectHeadRoutes);
app.use('/api/employee', employeeRoutes);
app.use('/api/project', projectRoutes);
app.use('/api/asset', assetRoutes);

// Serve React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
