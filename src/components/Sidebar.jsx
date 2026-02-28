import React from 'react'

import { ListGroup } from 'react-bootstrap'
import { AiOutlineHome } from "react-icons/ai"
import { BsBoxSeam, BsChatDots, BsPeople, BsBell } from "react-icons/bs"

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', icon: <AiOutlineHome  />, active: true },
    { name: 'Lost & Found', icon: <BsBoxSeam /> },
    { name: 'Complaints', icon: <BsChatDots /> },
    { name: 'Volunteers', icon: <BsPeople /> },
    { name: 'Notifications', icon: <BsBell /> },
  ]

  return (
    <div className="p-3">

        <ListGroup variant="flush">
            {menuItems.map((item, index) => (
                <ListGroup.Item 
                    key={index}
                    action 
                    className={`border-0 rounded-3 mb-2 d-flex align-items-center gap-3 p-3 ${item.active ? 'bg-success text-white' : 'text-muted'}`}
                    style={{ fontSize: '0.9rem', cursor: 'pointer',color:'green' }}
                >
                    <span className="fs-5">{item.icon}</span>
                    {item.name}
                </ListGroup.Item>
            ))}
        </ListGroup>
    </div>
  )
}

export default Sidebar