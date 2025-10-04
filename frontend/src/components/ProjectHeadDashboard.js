import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container, Row, Col, Card, Button, Table, Modal, Form,
  Alert, Nav, Tab, Badge, Image
} from 'react-bootstrap';
import { useAuth } from '../hooks/useAuth';
import { employeeAPI, projectAPI, assetAPI } from '../services/api';

const ProjectHeadDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('employees');
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [assets, setAssets] = useState([]);

  // Modal states
  const [showCreateEmployee, setShowCreateEmployee] = useState(false);
  const [showAssignProject, setShowAssignProject] = useState(false);
  const [showCreateAsset, setShowCreateAsset] = useState(false);
  const [employeeForm, setEmployeeForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    password: ''
  });
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    employeeEmail: '',
    startDate: '',
    endDate: '',
    workingStatus: 'pending'
  });

  const [assetForm, setAssetForm] = useState({
    assetName: '',
    employeeEmail: '',
    date: '',
    workingCondition: '',
    description: '',
    workingStatus: 'good',
    departmentName: ''
  });

  useEffect(() => {
    fetchEmployees();
    fetchProjects();
    fetchAssets();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await employeeAPI.getAll();
      setEmployees(response.data);
    } catch (error) {
      setError('Failed to fetch employees');
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await projectAPI.getAll();
      setProjects(response.data);
    } catch (error) {
      setError('Failed to fetch projects');
    }
  };

  const fetchAssets = async () => {
    try {
      const response = await assetAPI.getAll();
      setAssets(response.data);
    } catch (error) {
      setError('Failed to fetch assets');
    }
  };

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await employeeAPI.create(employeeForm);
      setSuccess('Employee created successfully!');
      setShowCreateEmployee(false);
      setEmployeeForm({ name: '', email: '', phone: '', city: '', password: '' });
      fetchEmployees();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create employee');
    } finally {
      setLoading(false);
    }
  };

  const handleAssignProject = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await projectAPI.create(projectForm);
      setSuccess('Project assigned successfully!');
      setShowAssignProject(false);
      setProjectForm({ title: '', description: '', employeeEmail: '', startDate: '', endDate: '', workingStatus: 'pending' });
      fetchProjects();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to assign project');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAsset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = { ...assetForm, date: assetForm.date };
      await assetAPI.create(payload);
      setSuccess('Asset created successfully!');
      setShowCreateAsset(false);
      setAssetForm({ assetName: '', employeeEmail: '', date: '', workingCondition: '', description: '', workingStatus: 'good', departmentName: '' });
      fetchAssets();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create asset');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProjectStatus = async (projectId, newStatus) => {
    try {
      await projectAPI.updateStatus(projectId, newStatus);
      setSuccess('Project status updated successfully!');
      fetchProjects();
    } catch (error) {
      setError('Failed to update project status');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getStatusBadge = (status) => {
    const variants = {
      'pending': 'warning',
      'in-progress': 'info',
      'completed': 'success'
    };
    return <Badge bg={variants[status]}>{status}</Badge>;
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <div className="bg-success text-white py-3">


        <Container fluid className="px-4">
          <Row className="align-items-center py-2">
            {/* Logo and Title Section */}
            <Col className="d-flex align-items-center">
              <div className="d-flex align-items-center">
                <div className="position-relative">
                  <Image
                    src="https://imgs.search.brave.com/aQP3fLJv8taV9V8Nj-JloDm9pQfmpdUDP4tPjfOWzhM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMueW91cnN0b3J5/LmNvbS9jcy9pbWFn/ZXMvY29tcGFuaWVz/LzgwODE2NWRlZjQz/ZC1VbnRpdGxlZGRl/c2lnbjE1LTE2MjAy/ODQzNTQ1OTIucG5n/P2ZtPWF1dG8mYXI9/MToxJm1vZGU9Zmls/bCZmaWxsPXNvbGlk/JmZpbGwtY29sb3I9/ZmZmJmZvcm1hdD1h/dXRvJnc9Mzg0JnE9/NzU"
                    alt="Company Logo"
                    width={50}
                    height={50}
                    className="rounded-circle shadow-sm"
                    style={{
                      border: "3px solid white",  //rgba(255,255,255,0.8)
                      objectFit: "cover",
                      aspectRatio: "1/1",
                      backgroundColor: '#fff'
                    }}
                  />

                </div>




                <div className="ms-3">
                  <h1
                    className="mb-0 text-white fw-semibold"
                    style={{ fontSize: "1.5rem", letterSpacing: "0.5px" }}
                  >
                    Project Head Dashboard
                  </h1>
                  <p className="mb-0 text-white-50 small">Management Portal</p>
                </div>
              </div>
            </Col>
            <Col xs="auto">
              <Button variant="outline-light" onClick={handleLogout}>
                Logout
              </Button>
            </Col>
          </Row>
        </Container>
      </div>


      <Container className="py-4">
        {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
        {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}

        <Row>
          <Col>
            <Card className="shadow-sm">
              <Card.Body>
                <Nav variant="tabs" activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                  <Nav.Item>
                    <Nav.Link eventKey="employees">Employees</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="projects">Projects</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="assets">Assets</Nav.Link>
                  </Nav.Item>
                </Nav>

                <Tab.Content className="mt-4">
                  <Tab.Pane active={activeTab === 'employees'}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h4>Employees</h4>
                      <Button
                        variant="success"
                        onClick={() => setShowCreateEmployee(true)}
                      >
                        Add Employee
                      </Button>
                    </div>

                    <Table striped bordered hover responsive>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>City</th>
                          <th>Created At</th>
                        </tr>
                      </thead>
                      <tbody>
                        {employees.map((emp) => (
                          <tr key={emp._id}>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.phone}</td>
                            <td>{emp.city}</td>
                            <td>{new Date(emp.createdAt).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Tab.Pane>

                  <Tab.Pane active={activeTab === 'projects'}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h4>Projects</h4>
                      <Button
                        variant="success"
                        onClick={() => setShowAssignProject(true)}
                      >
                        Assign Project
                      </Button>
                    </div>

                    <Table striped bordered hover responsive>
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Description</th>
                          <th>Employee</th>
                          <th>Start Date</th>
                          <th>End Date</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projects.map((project) => (
                          <tr key={project._id}>
                            <td>{project.title}</td>
                            <td>{project.description}</td>
                            <td>{project.employeeEmail}</td>
                            <td>{new Date(project.startDate).toLocaleDateString()}</td>
                            <td>{new Date(project.endDate).toLocaleDateString()}</td>
                            <td>{getStatusBadge(project.workingStatus)}</td>
                            <td>
                              <div className="btn-group" role="group">
                                <Button
                                  size="sm"
                                  variant="outline-warning"
                                  onClick={() => handleUpdateProjectStatus(project._id, 'pending')}
                                  disabled={project.workingStatus === 'pending'}
                                >
                                  Pending
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline-info"
                                  onClick={() => handleUpdateProjectStatus(project._id, 'in-progress')}
                                  disabled={project.workingStatus === 'in-progress'}
                                >
                                  In Progress
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline-success"
                                  onClick={() => handleUpdateProjectStatus(project._id, 'completed')}
                                  disabled={project.workingStatus === 'completed'}
                                >
                                  Completed
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Tab.Pane>

                  <Tab.Pane active={activeTab === 'assets'}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h4>Assets</h4>
                      <Button
                        variant="success"
                        onClick={() => setShowCreateAsset(true)}
                      >
                        Add Asset
                      </Button>
                    </div>

                    <Table striped bordered hover responsive>
                      <thead>
                        <tr>
                          <th>Asset Name</th>
                          <th>Employee</th>
                          <th>Date</th>
                          <th>Working Condition</th>
                          <th>Description</th>
                          <th>Working Status</th>
                          <th>Department</th>
                        </tr>
                      </thead>
                      <tbody>
                        {assets.map((asset) => (
                          <tr key={asset._id}>
                            <td>{asset.assetName}</td>
                            <td>{asset.employeeEmail}</td>
                            <td>{new Date(asset.date).toLocaleDateString()}</td>
                            <td>{asset.workingCondition}</td>
                            <td>{asset.description}</td>
                            <td>{asset.workingStatus}</td>
                            <td>{asset.departmentName}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Tab.Pane>
                </Tab.Content>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Create Employee Modal */}
      <Modal show={showCreateEmployee} onHide={() => setShowCreateEmployee(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create New Employee</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCreateEmployee}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Name <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                value={employeeForm.name}
                onChange={(e) => setEmployeeForm({ ...employeeForm, name: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="email"
                value={employeeForm.email}
                onChange={(e) => setEmployeeForm({ ...employeeForm, email: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                value={employeeForm.phone}
                onChange={(e) => setEmployeeForm({ ...employeeForm, phone: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>City <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                value={employeeForm.city}
                onChange={(e) => setEmployeeForm({ ...employeeForm, city: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="password"
                value={employeeForm.password}
                onChange={(e) => setEmployeeForm({ ...employeeForm, password: e.target.value })}
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCreateEmployee(false)}>
              Cancel
            </Button>
            <Button variant="success" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Employee'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Assign Project Modal */}
      <Modal show={showAssignProject} onHide={() => setShowAssignProject(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Assign New Project</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleAssignProject}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Project Title <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                value={projectForm.title}
                onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description <span className="text-danger">*</span></Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={projectForm.description}
                onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Employee Email <span className="text-danger">*</span></Form.Label>
              <Form.Select
                value={projectForm.employeeEmail}
                onChange={(e) => setProjectForm({ ...projectForm, employeeEmail: e.target.value })}
                required
              >
                <option value="">Select Employee</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp.email}>{emp.name} ({emp.email})</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Start Date <span className="text-danger">*</span></Form.Label>
                  <Form.Control
                    type="date"
                    value={projectForm.startDate}
                    onChange={(e) => setProjectForm({ ...projectForm, startDate: e.target.value })}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>End Date <span className="text-danger">*</span></Form.Label>
                  <Form.Control
                    type="date"
                    value={projectForm.endDate}
                    onChange={(e) => setProjectForm({ ...projectForm, endDate: e.target.value })}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Initial Status</Form.Label>
              <Form.Select
                value={projectForm.workingStatus}
                onChange={(e) => setProjectForm({ ...projectForm, workingStatus: e.target.value })}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowAssignProject(false)}>
              Cancel
            </Button>
            <Button variant="success" type="submit" disabled={loading}>
              {loading ? 'Assigning...' : 'Assign Project'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Create Asset Modal */}
      <Modal show={showCreateAsset} onHide={() => setShowCreateAsset(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create New Asset</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCreateAsset}>
          <Modal.Body>
            <Form.Group className="mb-3">
              {/* <Form.Label>Asset Name</Form.Label>
              <Form.Control
                type="text"
                value={assetForm.assetName}
                onChange={(e) => setAssetForm({ ...assetForm, assetName: e.target.value })}
                required
              /> */}

              {/* <Form.Label>Asset Name</Form.Label> */}
              {/* <Form.Select
                value={assetForm.assetname}
                onChange={(e) => setAssetForm({ ...assetForm, assetname: e.target.value })}
              >
                <option value="mobile">Mobile</option>
                <option value="laptop">Laptop</option>
                <option value="pc">PC</option>
                <option value="headset">HeadSet</option>
              </Form.Select> */}
              <Form.Label>Asset Name <span className="text-danger">*</span></Form.Label>
              <Form.Select
                value={assetForm.assetName}
                onChange={(e) => setAssetForm({ ...assetForm, assetName: e.target.value })}
                required
              >
                <option value="">Select Asset</option>
                <option value="Mobile">Mobile</option>
                <option value="Laptop">Laptop</option>
                <option value="PC">PC</option>
                <option value="Headset">Headset</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Employee Email <span className="text-danger">*</span></Form.Label>
              <Form.Select
                value={assetForm.employeeEmail}
                onChange={(e) => setAssetForm({ ...assetForm, employeeEmail: e.target.value })}
                required
              >
                <option value="">Select Employee</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp.email}>{emp.name} ({emp.email})</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Date <span className="text-danger">*</span></Form.Label>
                  <Form.Control
                    type="date"
                    value={assetForm.date}
                    onChange={(e) => setAssetForm({ ...assetForm, date: e.target.value })}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Department Name <span className="text-danger">*</span></Form.Label>
                  <Form.Control
                    type="text"
                    value={assetForm.departmentName}
                    onChange={(e) => setAssetForm({ ...assetForm, departmentName: e.target.value })}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Working Condition <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                value={assetForm.workingCondition}
                onChange={(e) => setAssetForm({ ...assetForm, workingCondition: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description <span className="text-danger">*</span></Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={assetForm.description}
                onChange={(e) => setAssetForm({ ...assetForm, description: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Working Status </Form.Label>
              <Form.Select
                value={assetForm.workingStatus}
                onChange={(e) => setAssetForm({ ...assetForm, workingStatus: e.target.value })}
              >
                <option value="good">Good</option>
                <option value="needs-repair">Needs Repair</option>
                <option value="not-working">Not Working</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCreateAsset(false)}>
              Cancel
            </Button>
            <Button variant="success" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Asset'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ProjectHeadDashboard;
