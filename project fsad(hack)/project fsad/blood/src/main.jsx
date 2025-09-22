import React from "react";
import  { StrictMode } from "react"; 
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom"; 
import "./index.css";
import Home from "./components/home.jsx";
import Updates from "./components/user/recentupdates/Updates.jsx";
import Stardonors from "./components/user/stardonors/Stardonors.jsx";
import PhotosVideos from "./components/user/photosandvedios/PhotosVideos.jsx";
import Events from "./components/user/upcommingevents/Events.jsx";
import Contactus from "./components/user/contactus/Contactus.jsx";
import BloodRequestForm from "./components/request/BloodRequestForm.jsx";
import BloodDonationPage from "./components/donor/BloodDonationpage.jsx";
import BloodDonation from "./components/donor/BloodDonation.jsx"
import ClientDetails from "./components/donor/ClientDetails.jsx"
import Login from "./components/authentication/Login.jsx";
import Signup from "./components/authentication/Signup.jsx";
import Log from "./components/authentication/Login.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    
    <BrowserRouter>
    <Routes> 
      
      
        <Route path="/*" element={<Home/>} /> 
        <Route path="/updates" element={<Updates />} />
        <Route path="/star" element={<Stardonors />} />
        <Route path="/photos-videos" element={<PhotosVideos />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<Contactus />} /> 
        <Route path="/BloodRequestForm" element={<BloodRequestForm />} />
        <Route path="/BloodDonationpage" element={<BloodDonationPage />} />
        <Route path="/BloodDonation" element={<BloodDonation />} />
        <Route path="/ClientDetails" element={<ClientDetails />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
         <Route path="/Log" element={<Log />} />
      </Routes>
      

     
    </BrowserRouter>
  </StrictMode>
);
