// Header.js
import React from "react";
import { useNavigate } from "react-router-dom";
import Logo from "./Logo.png"
import "./Header.css";

function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
      <img src={Logo} alt="Logo" className="logo" />
      <div className="header-button-container">
        <ul className="button">
        


          <li>
            <button className="header-button" onClick={() => navigate("/")}>
              Home Page
            </button>
          </li>
          <li>
            <button className="header-button" onClick={() => navigate("/updates")}>
              Recent Updates
            </button>
          </li>
          <li>
            <button className="header-button" onClick={() => navigate("/star")}>
              Our Star Donors
            </button>
          </li>
          <li>
            <button className="header-button" onClick={() => navigate("/photos-videos")}>
              Photos & Videos
            </button>
          </li>
          <li>
            <button className="header-button" onClick={() => navigate("/events")}>
              Upcoming Events
            </button>
          </li>
          <li>
            <button className="header-button" onClick={() => navigate("/contact")}>
              Contact Us
            </button>
          </li>
        </ul>
      </div>
      <div className="Slogo">
        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i
            className="fa fa-facebook-square"
            style={{ fontSize: "24px", color: "blue" }}
          ></i>
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i
            className="fa fa-twitter"
            style={{ fontSize: "30px", color: "skyblue" }}
          ></i>
        </a>
        <a
          href="https://www.youtube.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i
            className="fa fa-youtube"
            style={{ fontSize: "24px", color: "red" }}
          ></i>
        </a>
        <a
          href="https://www.google.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i
            className="fa fa-google"
            style={{ fontSize: "24px", color: "black" }}
          ></i>
        </a>

      
      </div>
      <div>
      <div className="login">
              <p>
                <a href="" onClick={() => navigate("/Login")}>Log In</a>
              </p>
            </div>
      </div>
    </header>
  );
}

export default Header;