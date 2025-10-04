import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container, Row, Col, Card, Button, Table, Modal, Form,
  Alert, Nav, Tab, Badge, Image
} from 'react-bootstrap';
import { useAuth } from '../hooks/useAuth';
import { projectHeadAPI, projectAPI, assetAPI } from '../services/api';
import logo from "../assets/logo.png";

const AdminDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('projectheads');
  const [projectHeads, setProjectHeads] = useState([]);
  const [projects, setProjects] = useState([]);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Modal states
  const [showCreateProjectHead, setShowCreateProjectHead] = useState(false);
  const [projectHeadForm, setProjectHeadForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    password: ''
  });

  useEffect(() => {
    fetchProjectHeads();
    fetchProjects();
    fetchAssets();
  }, []);

  const fetchProjectHeads = async () => {
    try {
      const response = await projectHeadAPI.getAll();
      setProjectHeads(response.data);
    } catch (error) {
      setError('Failed to fetch project heads');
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

  const handleCreateProjectHead = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await projectHeadAPI.create(projectHeadForm);
      setSuccess('Project Head created successfully!');
      setShowCreateProjectHead(false);
      setProjectHeadForm({ name: '', email: '', phone: '', city: '', password: '' });
      fetchProjectHeads();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create project head');
    } finally {
      setLoading(false);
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
      <div className="bg-primary text-white py-3">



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
                    Admin Dashboard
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
                    <Nav.Link eventKey="projectheads">Project Heads</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="projects">Projects</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="assets">Assets</Nav.Link>
                  </Nav.Item>
                </Nav>

                <Tab.Content className="mt-4">
                  <Tab.Pane active={activeTab === 'projectheads'}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h4>Project Heads</h4>
                      <Button
                        variant="primary"
                        onClick={() => setShowCreateProjectHead(true)}
                      >
                        Add Project Head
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
                        {projectHeads.map((ph) => (
                          <tr key={ph._id}>
                            <td>{ph.name}</td>
                            <td>{ph.email}</td>
                            <td>{ph.phone}</td>
                            <td>{ph.city}</td>
                            <td>{new Date(ph.createdAt).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Tab.Pane>

                  <Tab.Pane active={activeTab === 'projects'}>
                    <h4 className="mb-3">All Projects</h4>
                    <Table striped bordered hover responsive>
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Description</th>
                          <th>Employee</th>
                          <th>Start Date</th>
                          <th>End Date</th>
                          <th>Status</th>
                          <th>Assigned By</th>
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
                            <td>{project.assignedBy?.name || 'N/A'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Tab.Pane>

                  <Tab.Pane active={activeTab === 'assets'}>
                    <h4 className="mb-3">All Assets</h4>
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
                          <th>Created By</th>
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
                            <td>{asset.createdBy?.name || 'N/A'}</td>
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

      {/* Create Project Head Modal */}
      <Modal show={showCreateProjectHead} onHide={() => setShowCreateProjectHead(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create New Project Head</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCreateProjectHead}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Name <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                value={projectHeadForm.name}
                onChange={(e) => setProjectHeadForm({ ...projectHeadForm, name: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="email"
                value={projectHeadForm.email}
                onChange={(e) => setProjectHeadForm({ ...projectHeadForm, email: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                value={projectHeadForm.phone}
                onChange={(e) => setProjectHeadForm({ ...projectHeadForm, phone: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>City <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                value={projectHeadForm.city}
                onChange={(e) => setProjectHeadForm({ ...projectHeadForm, city: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="password"
                value={projectHeadForm.password}
                onChange={(e) => setProjectHeadForm({ ...projectHeadForm, password: e.target.value })}
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCreateProjectHead(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Project Head'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div >
  );
};

export default AdminDashboard;








