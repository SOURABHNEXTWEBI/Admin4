const Asset = require('../models/Asset');
const Employee = require('../models/Employee');

const createAsset = async (req, res) => {
  try {
    const { assetName, employeeEmail, date, workingCondition, description, workingStatus, departmentName } = req.body;

    const employee = await Employee.findOne({ email: employeeEmail });
    if (!employee) {
      return res.status(400).json({ message: 'Employee not found' });
    }

    const asset = new Asset({
      assetName,
      employeeEmail,
      date,
      workingCondition,
      description,
      workingStatus,
      departmentName,
      createdBy: req.user.id
    });

    await asset.save();
    res.status(201).json({ message: 'Asset created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllAssets = async (req, res) => {
  try {
    let assets;
    if (req.user.role === 'admin') {
      assets = await Asset.find().populate('createdBy', 'name email');
    } else if (req.user.role === 'projecthead') {
      assets = await Asset.find({ createdBy: req.user.id }).populate('createdBy', 'name email');
    }
    res.json(assets);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createAsset,
  getAllAssets
};


