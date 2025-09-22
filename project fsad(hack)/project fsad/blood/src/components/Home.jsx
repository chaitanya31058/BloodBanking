import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "./Logo.png";
import BloodDonation from "./BloodDonation.jpg";
import content from "./content.jpg";
import Header from "./heder&footer/Header";
import Footer from "./heder&footer/Footer";

import "./Home.css";

function Image() {
  return (
    <div>
      
    
    <div className="Image-container">
      
      <img src={content} alt="content" className="Image" width="100%" height="100%" />
    </div>
    </div>
  );
}

function Label() {
  return (
    <div className="label-container">
      <img src={Logo} alt="Logo" className="label-logo" width={150} height={150} />
      <div className="label-container-p">
        <h1>MSC Blood Banking</h1>
        <h4>Together making the world a better place</h4>
      </div>
    </div>
  );
}

function QuoteBanner() {
  return (
    <div className="quote-banner">
      <p>
        Working for MSC Blood Banking gives me more pleasure and satisfaction than what I get after
        delivering a stupendous blockbuster.
      </p>
      <p className="quote-author">- MSC</p>
    </div>
  );
}

function BloodCentre() {
  const navigate = useNavigate();

  return (
    <div className="blood-centre-container">
      <div className="info-box">
        <h2>BLOOD CENTRE</h2>
        <p>9.3 Lakh+ units collected and donated so far….</p>
        <div className="button">
          <button className="blood-centre-button" onClick={() => navigate("/BloodRequestForm")}>Request Your Blood</button>
          <button className="blood-centre-button" onClick={() => navigate("/BloodDonationpage")}>Donate Your Blood</button>
        </div>
      </div>
      <div className="video-box">
        <img src={BloodDonation} alt="BloodDonation" />
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about">
      <h2>About Us</h2>
      <p>MSC Blood Banking is dedicated to helping those in need by providing healthcare.</p>
    </section>
  );
}

function Stardonor() {
  return (
    <section id="stardonor">
      <h2>Our Star Donors</h2>
      <ul>
        <li>Blood Donation</li>
        <li>Healthcare Support</li>
        <li>Education for the Needy</li>
      </ul>
    </section>
  );
}

function PhotosVideos() {
  return (
    <section id="photosvideos">
      <h2>Photos & Videos</h2>
      <p>Add content for photos and videos here.</p>
    </section>
  );
}

function Events() {
  return (
    <section id="events">
      <h2>Upcoming Events</h2>
      <p>Add information about upcoming events here.</p>
    </section>
  );
}

function Contactus() {
  return (
    <section id="contact">
      <h2>Contact Us</h2>
      <p>Email: support@chiranjeevitrust.org</p>
    </section>
  );
}





function App() {
  return (
    <div className="container">
      <Header />
      <Image />
      <Label />
      <QuoteBanner />
      <BloodCentre />
      <About />
      <Stardonor />
      <PhotosVideos />
      <Events />
      <Contactus />
      <div className="fot"> 
      <Footer />
      </div>

    </div>
  );
}

export default App;
