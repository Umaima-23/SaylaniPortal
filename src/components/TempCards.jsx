import React from 'react'


const Cards = ({ Icon, title, Counts, color, bgColor }) => {
    return (
       <div className='d-flex  p-3 rounded-4 shadow-sm border bg-white flex-fill' 
         style={{ minWidth: '220px',flexDirection:'column' }}>

<div className='d-flex align-items-center justify-content-center rounded-circle me-3 mb-3' 
             style={{ width: '50px', height: '50px', backgroundColor: bgColor, flexShrink: 0 }}>
            <Icon size={24} color={color} />
        </div>

            <div>
            <p className='text-dark mb-0 small fw-bold' style={{ fontSize: '1rem' }}>{title}</p>
            <h2 className='mb-0 fw-bold' style={{ color: '#333' }}>{Counts}</h2>
        </div>
            
        </div>
    )
}

export default Cards