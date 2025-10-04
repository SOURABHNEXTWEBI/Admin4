const bcrypt = require('bcryptjs');
const Employee = require('../models/Employee');

const createEmployee = async (req, res) => {
  try {
    const { name, email, phone, city, password } = req.body;

    // Check if email already exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const employee = new Employee({
      name,
      email,
      phone,
      city,
      password: hashedPassword,
      createdBy: req.user.id
    });

    await employee.save();
    res.status(201).json({ message: 'Employee created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find({ createdBy: req.user.id }).select('-password');
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createEmployee,
  getAllEmployees
};
