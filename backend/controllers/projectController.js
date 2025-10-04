const Project = require('../models/Project');
const Employee = require('../models/Employee');

const createProject = async (req, res) => {
  try {
    const { title, description, employeeEmail, startDate, endDate, workingStatus } = req.body;

    // Check if employee exists
    const employee = await Employee.findOne({ email: employeeEmail });
    if (!employee) {
      return res.status(400).json({ message: 'Employee not found' });
    }

    const project = new Project({
      title,
      description,
      employeeEmail,
      startDate,
      endDate,
      workingStatus,
      assignedBy: req.user.id
    });

    await project.save();
    res.status(201).json({ message: 'Project assigned successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllProjects = async (req, res) => {
  try {
    let projects;
    if (req.user.role === 'admin') {
      projects = await Project.find().populate('assignedBy', 'name email');
    } else if (req.user.role === 'projecthead') {
      projects = await Project.find({ assignedBy: req.user.id }).populate('assignedBy', 'name email');
    }
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateProjectStatus = async (req, res) => {
  try {
    const { workingStatus } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.assignedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    project.workingStatus = workingStatus;
    await project.save();

    res.json({ message: 'Project status updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createProject,
  getAllProjects,
  updateProjectStatus
};
