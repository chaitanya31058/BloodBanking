import React from "react";
import Header from "../../heder&footer/Header"
import Footer from "../../heder&footer/Footer";
import photo1 from "./photo1.jpeg";
import photo2 from "./photo2.png";
import photo3 from "./photo3.png";
import photo4 from "./photo4.png";
import photo5 from "./photo5.png";
import photo6 from "./photo6.png";
import photo7 from "./photo7.png";
import photo8 from "./photo8.png";
import photo9 from "./photo9.png";
import photo10 from "./photo10.png";
import photo11 from "./photo11.png";
import photo12 from "./photo12.png";
import photo13 from "./photo13.png";
import photo14 from "./photo14.png";
import photo15 from "./photo15.png";
import photo16 from "./photo16.png";
import photo17 from "./photo17.png";
import photo18 from "./photo18.png";
import photo19 from "./photo19.png";
import photo20 from "./photo20.png";

import fsadprototype from "./fsadprototype.mp4";
import "./Photos.css";

function PhotosVideos() {
  return (
    <div className="page-container">
      <Header />
      <h1>Photos & Videos</h1>
      <p>Explore our gallery showcasing blood donation events and inspiring moments.</p>
      <div className="image-row-container">
        <div className="image-row">
          <img src={photo1} alt="photo1" />
          <img src={photo2} alt="photo2" />
        </div>
        <div className="image-row">
          <img src={photo3} alt="photo3" />
          <img src={photo4} alt="photo4" />
        </div>
        <div className="image-row">
          <img src={photo5} alt="photo5" />
          <img src={photo6} alt="photo6" />
        </div>
        <div className="image-row">
          <img src={photo7} alt="photo7" />
          <img src={photo8} alt="photo8" />
        </div>
        <div className="image-row">
          <img src={photo9} alt="photo9" />
          <img src={photo10} alt="photo10" />
        </div>
        <div className="image-row">
          <img src={photo11} alt="photo11" />
          <img src={photo12} alt="photo12" />
        </div>
        <div className="image-row">
          <img src={photo13} alt="photo13" />
          <img src={photo14} alt="photo14" />
        </div>
        <div className="image-row">
          <img src={photo15} alt="photo15" />
          <img src={photo16} alt="photo16" />
        </div>
        <div className="image-row">
          <img src={photo17} alt="photo17" />
          <img src={photo18} alt="photo18" />
        </div>
        <div className="image-row">
          <img src={photo19} alt="photo19" />
          <img src={photo20} alt="photo20" />
        </div>
      </div>
      <div>
      <video width="640" height="360" controls>
        <source src={fsadprototype} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      </div>
      <Footer />
    </div>
  );
}

export default PhotosVideos;