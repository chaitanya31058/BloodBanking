import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import Header from "../heder&footer/Header"
import Footer from "../heder&footer/Footer";
import './ClientDetails.css';

function ClientDetails() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bloodGroup: '',
    message: ''
  });

  const [nameCharCount, setNameCharCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (name === 'name') {
      setNameCharCount(value.length);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/clients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('Booking confirmed! Thank you for deciding to donate blood.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          bloodGroup: '',
          message: ''
        });
        setNameCharCount(0);
      } else {
        const error = await response.text();
      }
    } catch (error) {
      alert('Error: Could not connect to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="client-details-container">
      <Header />
      <div className="client-details-wrapper">
        <div className="header">
          <h1>Client Details</h1>
          <hr />
        </div>

        <div className="content-wrapper">
          <div className="form-section">
            <p className="intro-text">
              Thank you for deciding to donate blood. Kindly provide the below details so that we can be
              ready when you arrive.
            </p>

            <div className="login-box">
              <p>
                Already have an account? <a href=" " onClick={() => navigate("/Login")}>Log In</a> for faster booking.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">
                    Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                  <div className="char-count">
                    {nameCharCount}/100
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    Email <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">
                    Phone Number <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="bloodGroup">
                    Blood Group
                  </label>
                  <select
                    id="bloodGroup"
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="message">
                  Any Other Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="book-now-button"
                disabled={loading}
              >
                {loading ? "Booking..." : "Book Now"}
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className='fott'>
        <Footer />
      </div>
    </div>
  );
}

export default ClientDetails;