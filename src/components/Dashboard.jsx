import React,{useState,useEffect} from 'react'
import supabase from '../config/config'
import Cards from './TempCards'
import { Container } from 'react-bootstrap'
import { IoDocumentTextOutline } from "react-icons/io5"; 
import { HiOutlineChatAlt2 } from "react-icons/hi";     
import { AiOutlineCheckCircle } from "react-icons/ai";  
import { BsBoxSeam, BsCalendarEvent, BsWallet2, BsBackpack } from "react-icons/bs"; 
import Sidebar from './Sidebar';
import RecentActivity from './RecentActivity';

const Dashboard = () => {
    // lost and found
    const [reportCount, setReportCount] = useState(0);
   
    useEffect(() => {
        fetchReportCount();
    }, []);
    const fetchReportCount = async () => {
        const { count, error } = await supabase
            .from('portal')
            .select('*', { count: 'exact', head: true }); 
        if (error) {
            console.error('Error fetching count:', error);
        } else {
            setReportCount(count);
        }
    };
    // complaint
      const [subComp, setSubComp] = useState(0);
    useEffect(() => {
        fetchSubComp();
    }, []);
    const fetchSubComp = async () => {
        const { count, error } = await supabase
            .from('complaints')
            .select('*', { count: 'exact', head: true }); 
        if (error) {
            console.error('Error fetching complaint:', error);
        } else {
            setSubComp(count);
        }}
         // match count
     const [matchedCount, setMatchedCount] = useState(0);
        useEffect(() => {
        fetchMatchedCount();
    }, []);
        const fetchMatchedCount = async () => {
        const { count, error } = await supabase
            .from('portal')
            .select('*', { count: 'exact', head: true })
            .eq('status', 'Matched'); 

        if (error) {
            console.error('Error fetching matched items:', error);
        } else {
            setMatchedCount(count);
        }
    };
    return (
        <Container fluid className='mt-4 px-5'>

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="fw-bold text-dark">Lost & Found Reports</h1>
            </div>
            <div className="cards d-flex gap-4 flex-wrap">
                <Cards
                    Icon={IoDocumentTextOutline}
                    title='Total Reports'
                    Counts={reportCount}
                    color="#0D6EFD"
                    bgColor="#E7F0FF"

                />
                <Cards
                 Icon={HiOutlineChatAlt2}
                    title='Active Complaints'
                    Counts={subComp}
                     color="#FF4D4D"
                    bgColor="#FFE5E5"
                />
                <Cards 
                 Icon={AiOutlineCheckCircle}
                    title='Items Matched '
                    Counts={matchedCount}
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
  <RecentActivity refreshCounts={fetchMatchedCount}/>

 
</div>


        </Container>
    )
}

export default Dashboard