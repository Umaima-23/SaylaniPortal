import React from 'react'
import Cards from './TempCards'
import { Container } from 'react-bootstrap'
import { IoDocumentTextOutline } from "react-icons/io5"; 
import { HiOutlineChatAlt2 } from "react-icons/hi";     
import { AiOutlineCheckCircle } from "react-icons/ai";  
import { BsBoxSeam, BsCalendarEvent, BsWallet2, BsBackpack } from "react-icons/bs"; 
import Sidebar from './Sidebar';
import RecentActivity from './RecentActivity';

const Dashboard = () => {
    return (
        <Container fluid className='mt-4 px-5'>

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="fw-bold text-dark">Lost & Found Reports</h1>
            </div>
            <div className="cards d-flex gap-4 flex-wrap">
                <Cards
                    Icon={IoDocumentTextOutline}
                    title='Total Reports'
                    Counts='128'
                    color="#0D6EFD"
                    bgColor="#E7F0FF"

                />
                <Cards
                 Icon={HiOutlineChatAlt2}
                    title='Active Complaints'
                    Counts='128'
                     color="#FF4D4D"
                    bgColor="#FFE5E5"
                />
                <Cards 
                 Icon={AiOutlineCheckCircle}
                    title='Items Matched '
                    Counts='128'
                    color="#27AE60" 
                bgColor="#E8F5E9"
                   />
                <Cards 
                 Icon={BsCalendarEvent}
                    title='Events Registered'
                    Counts='128'
                   color="#F39C12" 
                bgColor="#FFF3E0" />
            </div>

{/* Sidebar Column (Left Side) */}
<div className="d-flex">
      <div style={{ width: '250px' }}>
    <Sidebar />
  </div>
  <RecentActivity/>

 
</div>


        </Container>
    )
}

export default Dashboard