import React from 'react';
import { Card, Row, Col, Badge, Button } from 'react-bootstrap';
import { BsBriefcase } from "react-icons/bs";
import clean2 from '../assets/clean2.avif'
import med from '../assets/med.jpg'
import { Navigate, useNavigate } from 'react-router-dom';
import RegForm from './RegForm'


const Event = () => {
const navigate  =useNavigate()

    return (
        <>
            <Card className="border-0 shadow-sm rounded-4 mb-4">
                <Card.Body className="p-3">
                    {/* Header */}
                    <div className="d-flex align-items-center mb-3">
                        <div className="bg-success rounded-2 p-1 me-2 d-flex align-items-center justify-content-center">
                            <BsBriefcase size={14} color="white" />
                        </div>
                        <h6 className="m-0 fw-bold">Register for Events</h6>
                    </div>

                    <div className="rounded-4 overflow-hidden position-relative mb-3 text-white" style={{ height: '50vh' }}>
                        <img
                            src="https://images.unsplash.com/photo-1718554707289-f51c314b84b6?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            className="w-100 h-100 object-fit-cover"
                            alt="Cleanup"
                        />
                        <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center bg-dark bg-opacity-25 text-center">
                            <h5 className="fw-bold m-0">Community Cleanup</h5>
                            <p className="small mb-2">Saturday, 22th June</p>
                            <Badge bg="white" text="dark" className="px-4 py-2 rounded-pill fw-normal">
                                City Park
                            </Badge>
                        </div>
                    </div>

                    <Row className="g-3 d-flex justify-content-evenly">
                        <Col xs={5}>
                            <Card className="border shadow-none rounded-3 overflow-hidden">
                                <img
                                    src={clean2}
                                    style={{ height: '30vh', width: '100%' }}
                                    className="object-fit-cover"
                                    alt="tech"
                                />
                                <Card.Body className="p-2">
                                    <p className="small fw-bold mb-1" style={{ fontSize: '11px' }}>Tech Workshop</p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="text-muted" style={{ fontSize: '9px' }}>June 15</span>
                                        <Button onClick={() => navigate('/RegForm')}  size="sm" variant="success" className="py-2 px-3" style={{ fontSize: '9px' }}>
                                            Register
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col xs={5}>
                            <Card className="border shadow-none rounded-3 overflow-hidden">
                                <img
                                    src={med}
                                    style={{ height: '30vh', width: '100%' }}

                                    className="object-fit-cover"
                                    alt="health"
                                />
                                <Card.Body className="p-2">
                                    <p className="small fw-bold mb-1" style={{ fontSize: '11px' }}>Health Camp</p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="text-muted" style={{ fontSize: '9px' }}>July 5</span>
                                         <Button onClick={() => navigate('/RegForm')}  size="sm" variant="success" className="py-2 px-3" style={{ fontSize: '9px' }}>
                                            Register
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        </>
    );
};

export default Event;