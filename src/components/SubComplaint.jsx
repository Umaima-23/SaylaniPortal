import React,{useState} from 'react';
import { Card, Form, Button, Row, Col, Badge, Table } from 'react-bootstrap';
import { BsBoxSeam, BsBriefcase, BsCalendar4Event, BsClockHistory, BsThreeDots } from "react-icons/bs";
import { HiLocationMarker } from "react-icons/hi";
import supabase from "../config/config";
import { useEffect } from 'react';
import Swal from 'sweetalert2'
import { RiDeleteBin5Line } from "react-icons/ri";



const SubComplaint = () => {
    const [compTit, setCompTit] = useState('')
    const [compDesc, setCompDesc] = useState('')
    const [urgency, setUrgency] = useState('low')
    const [complaints, setComplaints] = useState([])
    const [location, setLocation] = useState('')


    const fetchComplaints = async () => {
        const { data, error } = await supabase
            .from('complaints')
            .select('*')
            .order('id', { ascending: false });

        if (error) console.log('Error fetching:', error);
        else setComplaints(data);
    };
    useEffect(() => {
        fetchComplaints();
    }, []);
    const handleSubmit = async (e) => {
    e.preventDefault();
    
    const { data, error } = await supabase
        .from('complaints') 
        .insert([
            { 
                title: compTit, 
                description: compDesc, 
                urgency: urgency,
                status: 'Pending', 
                location: location 
            },
        ]);

    if (error) {
        console.error('Error inserting:', error);
        alert('problem in inserting data!');
    } else {
      Swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'Complaint successfully submitted!',
            timer: 2000,
            showConfirmButton: false
        });
            setCompTit('');
            setCompDesc('');
            fetchComplaints();
    }
};
const handleDelete = async (id) => {
    const result = await Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
        const { error } = await supabase
            .from('complaints')
            .delete()
            .eq('id', id);

        if (error) {
            Swal.fire('Error', 'Could not delete', 'error');
        } else {
            Swal.fire('Deleted!', 'Complaint has been removed.', 'success');
            fetchComplaints(); 
        }
    }
};
    return (
        <div>
            <div className="p-4 bg-light min-vh-100">
                <Card.Header className="bg-white border-0 pt-4 px-4 d-flex align-items-center">
                    <div className="bg-success bg-opacity-10 p-2 rounded-2 me-2">
                        <BsBriefcase className="text-success" size={20} />
                    </div>
                    <h5 className="fw-bold m-0">Submit Complaint</h5>
                </Card.Header>
                <Row className="g-4">
                    <Col>

                        <Card className="border-0 shadow-sm rounded-4 mb-4">

                            <Card.Body className="p-4 pt-2">
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="small fw-bold">Complaint Title</Form.Label>
                                        <Form.Control onChange={(e)=>{
                                            console.log(e.target.value)          
                                            setCompTit(e.target.value)
                                        }} value={compTit} placeholder='write your complaint title' required type="text" className="bg-light border-0 py-2" />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label className="small fw-bold">Category</Form.Label>
                                        <Form.Select className="bg-light border-0 py-2">
                                            <option>Backpacks</option>
                                            <option>Phone</option>
                                            <option>Wallet</option>
                                        </Form.Select>
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Control onChange={(e)=>{
                                            setCompDesc(e.target.value)
                                        }} as="textarea" rows={3} value={compDesc} placeholder="Description" className="bg-light border-0" />
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label className="small fw-bold">Location</Form.Label>
                                        <Form.Select onChange={(e)=>{
                                            console.log(e.target.value)          
                                            setLocation(e.target.value)}} value={location} className="bg-light border-0 py-2">
                                            <option>Select Location</option>
                                            <option>Paposh</option>
                                            <option>Garden</option>
                                            <option>Haji Sakeena</option>
                                            <option>Zaitoon</option>
                                            <option>Numaish</option>
                                            <option>Bahadurabad</option>
                                        </Form.Select>
                                    </Form.Group>

                                   <div className="d-flex align-items-center mb-4 bg-light p-3 rounded-3 border-0">
                                    <div className="d-flex align-items-center me-auto">
                                        <BsCalendar4Event className="text-success me-2" />
                                        <span className="fw-bold small">Urgency</span>
                                    </div>
                                    <div className="d-flex gap-3">
                                        {['low', 'med', 'high'].map((level) => (
                                            <Form.Check 
                                                key={level}
                                                inline 
                                                label={level.charAt(0).toUpperCase() + level.slice(1)} 
                                                name="urg" 
                                                type="radio" 
                                                checked={urgency === level}
                                                onChange={() => setUrgency(level)} 
                                            />
                                        ))}
                                    </div>
                                </div>
                                    <div className='d-flex justify-content-center'>
                                        <Button type='submit' variant="primary" className=" py-2 fw-bold border-0" style={{ backgroundColor: '#4285F4' }}>
                                            Submit Complaint
                                        </Button>
                                    </div>

                                </Form>
                            </Card.Body>
                        </Card>

                        <Card className="border-0 shadow-sm rounded-4">
                            <Card.Body className="p-4">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h6 className="fw-bold m-0">My Complaints</h6>
                                    <span className="text-muted small">Status: All | Category: All</span>
                                </div>
                                <Table responsive borderless className="align-middle small">
                                    <thead className="bg-light">
                                        <tr className="text-muted">
                                            <th>ID</th>
                                            <th>Complaints</th>
                                            <th>Location</th>
                                            <th>Status</th>
                                            <th className="text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                    {complaints.map((item) => (
                                        <tr key={item.id} className="border-top">
                                            <td className="fw-bold">#{item.id}</td>
                                            <td>{item.title}</td>
                                            <td><HiLocationMarker className="text-muted me-1" /> {item.location}</td>
                                            <td>
                                                <Badge className={item.status === 'Resolved' ? 'badge-resolved' : 'badge-pending'}>
                                                    {item.status}
                                                </Badge>
                                            </td>
                                            <td className="text-center">
                                                <Button 
        variant="link" 
        className="text-danger p-0" 
        onClick={() => handleDelete(item.id)}
    >
        <RiDeleteBin5Line  size={18} />
        <span className="ms-1 small">Delete</span>
    </Button>
                                                </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                            </Card.Body>
                        </Card>
                    </Col>


                </Row>

                <style>{`
               .badge-pending { background-color: #FFF3CD !important; color: #856404 !important; border: 1px solid #FFE69C; font-weight: 500; border-radius: 8px; padding: 6px 12px; }
                .badge-resolved { background-color: #D1E7DD !important; color: #0F5132 !important; border: 1px solid #BADBCC; font-weight: 500; border-radius: 8px; padding: 6px 12px; }
                .cursor-pointer { cursor: pointer; }
            `}</style>
            </div>
        </div>
    );
};


export default SubComplaint