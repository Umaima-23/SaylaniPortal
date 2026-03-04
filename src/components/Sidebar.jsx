import React from 'react'

import { ListGroup } from 'react-bootstrap'
import { AiOutlineHome } from "react-icons/ai"
import { BsBoxSeam, BsChatDots, BsPeople, BsBell } from "react-icons/bs"
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const navigate = useNavigate();
  const location = useLocation();
  const menuItems = [
    { name: 'Dashboard', icon: <AiOutlineHome  />, active: true,path:'/Dashboard' },
    { name: 'Lost & Found', icon: <BsBoxSeam />,path:'/ReportLost' },
    { name: 'Complaints', icon: <BsChatDots />,path:'/SubComplaint' },
    { name: 'Volunteers', icon: <BsPeople />,path:'/Event' },
    { name: 'Notifications', icon: <BsBell /> },
  ]

  return (
    <div className="p-3">

        <ListGroup variant="flush">
            {menuItems.map((item, index) => {
                const isActive = location.pathname === item.path;
            
                return(
                <ListGroup.Item 
                    key={index}
                    onClick={() => navigate(item.path)} 
                        className={`border-0 rounded-3 mb-2 d-flex align-items-center gap-3 p-3 ${
                            isActive ? 'bg-success text-white' : 'text-muted'
                        }`}
                    style={{ fontSize: '0.9rem', cursor: 'pointer',color:'green' }}
                >
                    <span className="fs-5">{item.icon}</span>
                    <span>{item.name}</span>
                </ListGroup.Item>
            
            )
        
})}
        </ListGroup>
    </div>
        )
    }

export default Sidebar