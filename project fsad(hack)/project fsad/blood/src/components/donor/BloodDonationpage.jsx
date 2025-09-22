import React from 'react';
import Header from "../heder&footer/Header"
import Footer from "../heder&footer/Footer";
import { useNavigate } from "react-router-dom";
import './BloodDonationPage.css';

const BloodDonationPage = () => {
    const navigate = useNavigate();
  
  return (
    <div className="blood-donation-container">
      <Header />
      <h1 className="main-title">Schedule Your Visit to CCT</h1>
      
      <div className="content-wrapper">
        <div className="image-container">
          <img 
            src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
            alt="Blood donation session with medical staff and donors" 
            className="donation-image"
          />
        </div>
        
        <div className="info-container">
          <h2 className="donation-title">Blood Donation</h2>
          <div className="divider"></div>
          <button className="blood-centre-button" onClick={() => navigate("/ClientDetails")}>Book Now</button>

        </div>
      </div>
      <div className='fott'>

     
      <Footer />
      </div>
    </div>
  );
};

export default BloodDonationPage;