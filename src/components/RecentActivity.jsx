import React, { useEffect, useState } from 'react'
import { Table, Badge, Card, Button, Form, Container, Row, Col } from 'react-bootstrap'
import { BsBoxSeam, BsWallet2, BsBackpack } from "react-icons/bs"
import { HiDocumentReport } from "react-icons/hi";
import Dashboard from './Dashboard';
import ReportLost from './ReportLost';
import SubComplaint from './SubComplaint';
import Event from './Event';
import { toast } from 'react-toastify';


import { useNavigate } from 'react-router-dom';
import supabase from '../config/config'


const RecentActivity = ({ refreshCounts }) => {
  const navigate = useNavigate()
  const [activities, setActivities] = useState([])
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    fetchData()
  }, [])
  async function fetchData() {
    try {
      const { data, error } = await supabase
        .from('portal')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) {
        console.log(error.message);
      }
      if (data) {
        console.log(data);
        setActivities(data)
      }
    } catch (error) {
      console.log('error in fetching data', error.message);

    }
  }
  const getBadgeVariant = (urgency) => {
    switch (urgency?.toLowerCase()) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'secondary';
    }
  };
  const handleMarkAsMatched = async (itemId) => {
    const { error } = await supabase
      .from('portal')
      .update({ status: 'Matched' })
      .eq('id', itemId);

    if (error) {
      toast.error("Update failed!");
    } else {
      toast.success("Status updated to Matched!");
      fetchData();
      if (refreshCounts) refreshCounts();
    }
  };
  const displayedActivities = showAll ? activities : activities.slice(0, 3);
  return (
    <>
      <div>
        <Card className="border-0 shadow-sm rounded-4 mt-4">
          <Card.Body className="p-4" style={{ minWidth: '70vw' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold m-0">Recent Activity</h5>
              {activities.length > 3 && (
            <Button 
              variant="link" 
              className="text-success fw-bold text-decoration-none"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Show Less' : 'View All'}
            </Button>
          )}

            </div>

            <Table borderless hover responsive className="align-middle">
              <tbody>
                {displayedActivities.length > 0 ? (
                  displayedActivities.map((item) => (
                    <tr key={item.id} className="border-bottom">
                      <td className="py-3 px-0">
                        <div className="d-flex align-items-center">
                          <div className="bg-light p-2 rounded-2 me-3">
                            <BsBoxSeam className="text-success" size={20} />
                          </div>
                          <span className="fw-bold text-dark">{item.title}</span>
                        </div>
                      </td>
                      <td className="py-3 text-muted small">
                        {item.category}
                      </td>
                      <td>
                        <Badge bg={item.status === 'Matched' ? 'success' : 'warning'}>
                          {item.status || 'Pending'}
                        </Badge>
                      </td>
                      <td>
                        {item.status !== 'Matched' && (
                          <Button
                            variant="outline-success"
                            size="sm"
                            className="rounded-pill"
                            onClick={() => handleMarkAsMatched(item.id)}
                          >
                            Mark Matched
                          </Button>
                        )}
                      </td>
                      <td className="py-3 text-end">
                        <Badge
                          pill
                          bg={getBadgeVariant(item.urgency)}
                          className="px-3 py-2"
                          style={{ minWidth: '80px', fontWeight: '500' }}
                        >
                          {item.urgency}
                        </Badge>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center py-4 text-muted">
                      No recent activity found.
                    </td>
                  </tr>
                )}
              </tbody>

            </Table>
            <Button onClick={() => navigate('/ReportLost')} variant="success" className="rounded-3 mt-3 px-3 p-2 me-3">
              <HiDocumentReport fill="white" className="me-2" />
              Report Lost Items
            </Button>
            <Button onClick={() => navigate('/SubComplaint')} variant="light" style={{ boxShadow: '0px 0px 3px black' }} className="rounded-3 px-3 mt-3 p-2">
              <HiDocumentReport fill="green" className="me-2" />
              Submit Complaint
            </Button>
            <Button onClick={() => navigate('/Event')} variant="light" className="rounded-3 mt-3 ms-3 px-3 p-2 me-3" style={{ boxShadow: '0px 0px 3px black' }}>
              <HiDocumentReport fill="orange" className="me-2" />
              Register for Event
            </Button>
          </Card.Body>
        </Card>
      </div>


      <div>


      </div>
    </>



  )

}

export default RecentActivity