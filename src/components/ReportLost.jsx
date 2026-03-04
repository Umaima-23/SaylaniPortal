import React, { useState } from 'react'
import { FaSuitcase } from "react-icons/fa";
import { Card, Form, Row, Col, Button, Container } from 'react-bootstrap';
import supabase from '../config/config'
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast,Bounce } from 'react-toastify';

const ReportLost = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('')
    const [desc, setDesc] = useState('')
    const [category, setCategory] = useState('')
    const [color, setColor] = useState('')
    const [urgency, setUrgency] = useState('')


    const handleSubmit = async (e) => {
        e.preventDefault()
        const { error } = await supabase
            .from('portal')
            .insert([{
                title: title,
                description: desc,
                category: category,
                urgency: urgency,
                color: color,
                status:'Lost'
            }])
        if (error) {
            console.log(error, error.message);

        } else {
    toast('Report submitted successfully!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,

     
    });

    setTimeout(() => {
        navigate('/Dashboard');
    }, 5000);
}
    }
    return (
        <>
            <div className='p-4 pb-0'><h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}><FaSuitcase className='me-3 mb-2' color='#66b032' />Lost Found Report</h1> </div>
            <hr />

            <Card.Body className="p-4 p-md-5 border-0 shadow-lg rounded-4 mt-4" style={{ margin: '50px' }}>
                <h4 className="fw-bold mb-4">Report Lost Item</h4>

                <Form onSubmit={handleSubmit}>
                    {/* Item Name */}
                    <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold text-muted small">Item Name</Form.Label>
                        <Form.Control onChange={(e) => {
                            console.log(e.target.value);
                            setTitle(e.target.value)
                        }} value={title} type="text" placeholder="Enter item name" className="py-2 bg-light border-0" />
                    </Form.Group>

                    {/* Category Row */}
                    <Row className="mb-4">
                        <Col md={6}>
                            <Form.Group>
                                <Form.Label className="fw-semibold text-muted small">Category</Form.Label>
                                <Form.Select value={category} onChange={(e) => setCategory(e.target.value)} className="py-2 bg-light border-0">
                                    <option>Select Category</option>
                                    <option>Electronics</option>
                                    <option>Documents</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mt-4 mt-md-0">
                                <Form.Label className="d-none d-md-block">&nbsp;</Form.Label>
                                <Form.Select value={color} onChange={(e) => setColor(e.target.value)} className="py-2 bg-light border-0">
                                    <option >select color</option>
                                    <option >pink</option>
                                    <option >blue</option>
                                    <option >orange</option>
                                    <option >yellow</option>
                                    <option >green</option>
                                    <option >white</option>
                                    <option >red</option>
                                    <option >black</option>



                                </Form.Select>
                            </Form.Group>
                        </Col>
                    </Row>

                    {/* Description */}
                    <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold text-muted small">Description</Form.Label>
                        <Form.Control onChange={(e) => {
                            console.log(e.target.value);
                            setDesc(e.target.value)

                        }} as="textarea" rows={3} placeholder="Describe the item..." className="bg-light border-0" />
                    </Form.Group>

                    {/* Location */}
                    <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold text-muted small">Location</Form.Label>
                        <Form.Select className="py-2 bg-light border-0 text-muted">
                            <option disabled>search location</option>
                            <option>Bahadurabad</option>
                            <option>Nazimabad</option>
                            <option>Numaish</option>
                            <option>Aliabad</option>
                            <option>Garden</option>
                        </Form.Select>
                    </Form.Group>

                    {/* Urgency Section */}
                    <Form.Group className="mb-5">
                        <Form.Label className="fw-semibold text-muted small">Urgency</Form.Label>
                        <div className="d-flex border rounded-3 overflow-hidden text-center" style={{ cursor: 'pointer' }}>
                            {/* Low */}
                            <div
                                onClick={() => setUrgency('Low')}
                                className={`flex-fill py-2 border-end d-flex align-items-center justify-content-center gap-2 ${urgency === 'Low' ? 'bg-success text-white' : ''}`}
                            >
                                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: urgency === 'Low' ? 'white' : '#198754' }}></div>
                                <span className="small fw-bold">Low</span>
                            </div>
                            {/* Medium */}
                            <div
                                onClick={() => setUrgency('Medium')}
                                className={`flex-fill py-2 border-end d-flex align-items-center justify-content-center gap-2 ${urgency === 'Medium' ? 'bg-warning text-dark' : ''}`}
                            >
                                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: urgency === 'Medium' ? 'black' : '#ffc107' }}></div>
                                <span className="small fw-bold">Medium</span>
                            </div>
                            {/* High */}
                            <div
                                onClick={() => setUrgency('High')}
                                className={`flex-fill py-2 d-flex align-items-center justify-content-center gap-2 ${urgency === 'High' ? 'bg-danger text-white' : ''}`}
                            >
                                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: urgency === 'High' ? 'white' : '#dc3545' }}></div>
                                <span className="small fw-bold">High</span>
                            </div>
                        </div>
                    </Form.Group>

                    {/* Submit Button */}
                    <div className="d-flex justify-content-center">
                        <Button type='submit' variant="primary" className="rounded-3 fw-bold py-2 pe-3 ps-3 shadow-sm" style={{ backgroundColor: '#0057a8', border: 'none' }}>
                            Submit Complaint
                        </Button>
                    </div>
                </Form>
            </Card.Body>
              <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />

           
        </>
    )
}

export default ReportLost