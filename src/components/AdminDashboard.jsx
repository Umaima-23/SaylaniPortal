import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import supabase from '../config/config';
import Swal from 'sweetalert2';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Note: Auth users table direct access nahi hoti, 
      // isliye hum 'profiles' table se count le rahe hain
      const { count, error } = await supabase
        .from('profiles') 
        .select('*', { count: 'exact', head: true });

      if (error) throw error;
      setTotalUsers(count || 0);
    } catch (error) {
      console.error("Error fetching stats:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/Login');
  };

  return (
    <div className="bg-light min-vh-100 p-4">
      <Container fluid>
        <Row className="mb-4 align-items-center">
          <Col>
            <div className="d-flex align-items-center gap-2">
              <div className="bg-success text-white p-2 rounded-3">📋</div>
              <h2 className="fw-bold m-0">Admin Panel</h2>
            </div>
          </Col>
          <Col className="text-end">
            <Button variant="danger" onClick={handleLogout} className="rounded-pill px-4">
              Logout
            </Button>
          </Col>
        </Row>

        <Row className="g-4">
          <Col lg={8}>
            <Row className="g-3 mb-4">
              {/* Real-time Total Users Card */}
              <Col md={6}>
                <Card className="border-0 shadow-sm p-3 rounded-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="fs-3 p-3 rounded-3 bg-primary text-white">👤</div>
                    <div>
                      <div className="text-muted small fw-bold">TOTAL REGISTERED</div>
                      <h3 className="fw-bold m-0">{loading ? "..." : totalUsers}</h3>
                    </div>
                  </div>
                </Card>
              </Col>
              
              <StatCard title="Open Complaints" value="12" icon="📂" color="#fee2e2" iconColor="#dc2626" />
            </Row>

            <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
              <Card.Body className="p-4">
                <h5 className="fw-bold mb-4">Recent Activity</h5>
                <Table responsive hover align="middle">
                  <thead className="bg-light">
                    <tr>
                      <th>ID</th>
                      <th>Item/Complaint</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>#508</td>
                      <td>Broken Desk - Room 4</td>
                      <td><Badge bg="success">Resolved</Badge></td>
                    </tr>
                    <tr>
                      <td>#510</td>
                      <td>Lost Wallet - Cafeteria</td>
                      <td><Badge bg="warning">Pending</Badge></td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="border-0 shadow-lg h-100 rounded-5 text-white p-4" style={{ backgroundColor: '#2d3139' }}>
              <h4 className="fw-bold mb-4">Quick Alerts</h4>
              <div className="d-flex flex-column gap-3">
                <div className="bg-white text-dark p-3 rounded-4 shadow-sm">
                  <h6 className="fw-bold mb-1">New User Joined</h6>
                  <small className="text-muted">Just now</small>
                </div>
                <div className="bg-white text-dark p-3 rounded-4 shadow-sm">
                  <h6 className="fw-bold mb-1">Complaint #510 Filed</h6>
                  <small className="text-muted">5 mins ago</small>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

const StatCard = ({ title, value, icon, color, iconColor }) => (
  <Col md={6}>
    <Card className="border-0 shadow-sm p-3 rounded-4">
      <div className="d-flex align-items-center gap-3">
        <div className="fs-3 p-3 rounded-3" style={{ backgroundColor: color, color: iconColor }}>
          {icon}
        </div>
        <div>
          <div className="text-muted small fw-bold">{title}</div>
          <h3 className="fw-bold m-0">{value}</h3>
        </div>
      </div>
    </Card>
  </Col>
);

export default AdminDashboard;