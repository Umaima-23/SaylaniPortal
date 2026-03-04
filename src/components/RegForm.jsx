import React, { useState } from 'react';
import { Form, Button, Card, Container, Row, Col } from 'react-bootstrap';
import supabase from '../config/config';
import Swal from 'sweetalert2';

const RegForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    event_name: '',
    availability: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) throw new Error("Please login first!");

      const { error } = await supabase
        .from('eventsPort') 
        .insert([
          { 
            name: formData.name, 
            event_name: formData.event_name, 
            availability: formData.availability,
            email: user.email,
            user_id: user.id 
          }
        ]);

      if (error) throw error;

      Swal.fire("Success!", "Registered for event!", "success");
      setFormData({ name: '', event_name: '', availability: '' });

    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="border-0 shadow-lg p-4 rounded-4">
            <Card.Body>
              <h3 className="fw-bold mb-4 text-center">Volunteer Registration</h3>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3 text-start">
                  <Form.Label className="small fw-bold">Full Name</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Enter your name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required 
                  />
                </Form.Group>

                <Form.Group className="mb-3 text-start">
                  <Form.Label className="small fw-bold">Select Event</Form.Label>
                  <Form.Select 
                    value={formData.event_name}
                    onChange={(e) => setFormData({...formData, event_name: e.target.value})}
                    required
                  >
                    <option value="">Choose an event...</option>
                    <option value="Health camp ">Health Camp</option>
                    <option value="Food Distribution">Food Distribution</option>
                    <option value="Community Clean-up">Community Clean-up</option>
                    <option value="Tech Workshop">Teach Workshop</option>

                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4 text-start">
                  <Form.Label className="small fw-bold">Availability</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="e.g. Mon-Fri, 2pm-5pm" 
                    value={formData.availability}
                    onChange={(e) => setFormData({...formData, availability: e.target.value})}
                    required 
                  />
                </Form.Group>

                <Button variant="success" type="submit" disabled={loading} className="w-100 py-2 fw-bold rounded-3 shadow-sm">
                  {loading ? 'Registering...' : 'Submit Application'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RegForm;