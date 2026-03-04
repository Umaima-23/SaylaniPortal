import React, { useState } from 'react'
import saylaniLogo from "../assets/logo.png";
import { Button, Form, Container, Row, Col, Card } from 'react-bootstrap';
import supabase from '../config/config';
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const navigate = useNavigate();
    const [role, setRole] = useState('student'); 
  const handleSubmit = async (e) => {
    e.preventDefault()
      // console.log('this is name',username);


    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
       
        data: { 
          display_name: username,
          role: role

         }
        
      }
      
    })
    if (!email || !password||!username) {
      Swal.fire({
        icon: "warning",
        title: "Fields Required",
        text: "Please enter both email and password",
      });
      return;
    }
    console.log(email, password)
    console.log('nameeee',username);
    ;
    if (error) {
      Swal.fire({
        icon: "error",
        title: "Signup Failed",
        text: error.message,
      });
    }
    else {
      console.log('done signup');
      console.log(data)
      Swal.fire({
        title: 'Signed up successfully!',
        text: 'Welcome to Saylani website',
        icon: 'success',
        showConfirmButton: false,
        toast: true,
        timer: 3000,
        position: 'top-end',
        timerProgressBar: true,
        background: 'white',
        color: '#2A52BE',
      });
      setTimeout(() => {
        navigate('/Login');
      }, 2000);

    }

  }

  return (
    <div className='main vh-100 d-flex align-items-center justify-content-center bg-light'>
      <Container >
        <Row className='align-items-top'>

          <Col md={6} className='text-left px-5'>
            <img src={saylaniLogo} alt="Saylani" style={{ height: '60px' }} className='mb-4' />
            <h1 className='display-4 fw-bold text-dark mt-5'>Campus Portal</h1>
            <h5 className='text-dark fs-5'>
              Manage reports, complaints <br /> & events in one place.
            </h5>
          </Col>

          <Col md={5} className='ms-auto'>
            <Card className='border-0 shadow-lg p-4 rounded-4'>
              <Card.Body>
                <h3 className='fw-bold mb-4'>Signup</h3>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className='small fw-bold'>Full Name / Username</Form.Label>
                    <Form.Control 
                      type="text" 
                      value={username} 
                      placeholder="Doraemon" 
                      onChange={(e) => setUsername(e.target.value)} 
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label className='small fw-bold'>Email</Form.Label>
                    <Form.Control type="email" value={email} placeholder="Enter your email" className='p-2' onChange={(e) => {
                      console.log(e.target.value);
                      setEmail(e.target.value)


                    }} />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className='small fw-bold'>Password</Form.Label>
                    <Form.Control type="password" value={password} placeholder="Enter password" className='p-2' onChange={(e) => {
                      console.log(e.target.value)
                      setPassword(e.target.value)
                        ;

                    }} />
                  </Form.Group>


              <div className='d-flex gap-2 mb-4'>
                    <Button 
                      variant={role === 'student' ? "primary" : "light"} 
                      className='w-50 fw-bold'
                      onClick={() => setRole('student')}
                    >Student</Button>
                    <Button 
                      variant={role === 'admin' ? "primary" : "light"} 
                      className='w-50 fw-bold'
                      onClick={() => setRole('admin')}
                    >Admin</Button>
                  </div>

                  <Button variant="primary" type="submit" className='w-100 py-2 fw-bold mb-3 rounded-3 shadow-sm'>
                    Sign Up
                  </Button>

                  <div className='text-center'>
                    <Button variant="outline-dark" className='w-100 d-flex align-items-center justify-content-center gap-2 rounded-3'>
                      <img src="https://image.similarpng.com/file/similarpng/very-thumbnail/2020/06/Logo-google-icon-PNG.png" width="18" alt="google" />
                      Sign in with Google
                    </Button>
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

export default Signup