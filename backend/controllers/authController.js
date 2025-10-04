const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const ProjectHead = require('../models/ProjectHead');

const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: admin._id, role: 'admin' }, 
      process.env.JWT_SECRET || 'your-secret-key', 
      { expiresIn: '1h' }
    );
    
    res.json({ 
      token, 
      user: { id: admin._id, email: admin.email, role: 'admin' } 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const projectHeadLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const projectHead = await ProjectHead.findOne({ email });

    if (!projectHead) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, projectHead.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: projectHead._id, role: 'projecthead' }, 
      process.env.JWT_SECRET || 'your-secret-key', 
      { expiresIn: '1h' }
    );
    
    res.json({ 
      token, 
      user: { id: projectHead._id, email: projectHead.email, role: 'projecthead' } 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  adminLogin,
  projectHeadLogin
};
