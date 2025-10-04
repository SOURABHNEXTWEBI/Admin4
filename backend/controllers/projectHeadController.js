const bcrypt = require('bcryptjs');
const ProjectHead = require('../models/ProjectHead');

const createProjectHead = async (req, res) => {
  try {
    const { name, email, phone, city, password } = req.body;

    // Check if email already exists
    const existingProjectHead = await ProjectHead.findOne({ email });
    if (existingProjectHead) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const projectHead = new ProjectHead({
      name,
      email,
      phone,
      city,
      password: hashedPassword
    });

    await projectHead.save();
    res.status(201).json({ message: 'Project Head created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllProjectHeads = async (req, res) => {
  try {
    const projectHeads = await ProjectHead.find().select('-password');
    res.json(projectHeads);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createProjectHead,
  getAllProjectHeads
};
