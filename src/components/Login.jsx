import React, { useState } from 'react'
import saylaniLogo from "../assets/logo.png";
import { Button, Form, Container, Row, Col, Card } from 'react-bootstrap';
import supabase from '../config/config';
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!email || !password) {
      Swal.fire({
        icon: "warning",
        title: "Fields Required",
        text: "Please enter your credentials",
      });
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: password,
    })

    if (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.message,
      });
    } else {
      const userRole = data.user?.user_metadata?.role || 'student';
      const fullName = data.user?.user_metadata?.display_name || 'User';
      

      Swal.fire({
        title: 'Login Successful!',
        text: `Welcome back, ${fullName}`,
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end',
      });

      setTimeout(() => {
        if (userRole === 'admin') {
          navigate('/AdminDashboard');
        } else {
          navigate('/Dashboard');
        }
      }, 1500);
    }
  }

  return (
    <div className='main vh-100 d-flex align-items-center justify-content-center bg-light'>
      <Container>
        <Row className='align-items-center'>
          <Col md={6} className='text-left px-5'>
            <img src={saylaniLogo} alt="Saylani" style={{ height: '60px' }} className='mb-4' />
            <h1 className='display-4 fw-bold text-dark mt-5'>Campus Portal</h1>
            <p className='text-secondary fs-5'>
              Login to access your personalized <br /> dashboard and reports.
            </p>
          </Col>
          <Col md={5} className='ms-auto'>
            <Card className='border-0 shadow-lg p-4 rounded-4'>
              <Card.Body>
                <h3 className='fw-bold mb-4'>Login</h3>
                <Form onSubmit={handleLogin}>
                  <Form.Group className="mb-3 text-start">
                    <Form.Label className='small fw-bold'>Email Address</Form.Label>
                    <Form.Control 
                      type="email" 
                      placeholder="name@example.com" 
                      className='p-2'
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Form.Group>
                  <Form.Group className="mb-4 text-start">
                    <div className="d-flex justify-content-between">
                        <Form.Label className='small fw-bold'>Password</Form.Label>
                        <span className="small text-primary" style={{cursor:'pointer'}}>Forgot?</span>
                    </div>
                    <Form.Control 
                      type="password" 
                      placeholder="Enter password" 
                      className='p-2'
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </Form.Group>
                  <Button variant="primary" type="submit" className='w-100 py-2 fw-bold mb-3 rounded-3 shadow-sm'>
                    Log In
                  </Button>
                  <div className='text-center mb-3'>
                    <span className='text-muted small'>Or continue with</span>
                  </div>
                  <Button type="button" variant="outline-dark" className='w-100 d-flex align-items-center justify-content-center gap-2 rounded-3 mb-4'>
                    <img src="https://image.similarpng.com/file/similarpng/very-thumbnail/2020/06/Logo-google-icon-PNG.png" width="18" alt="google" />
                    Google
                  </Button>
                  <div className='text-center'>
                    <p className='small text-muted'>
                        Don't have an account? 
                        <span className='text-primary fw-bold ms-1' style={{cursor:'pointer'}} onClick={() => navigate('/signup')}>
                            Create Account
                        </span>
                    </p>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Login;