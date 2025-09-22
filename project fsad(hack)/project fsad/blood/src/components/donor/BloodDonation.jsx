import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import Header from "../heder&footer/Header"
import Footer from "../heder&footer/Footer";

import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import './BloodDonation.css';

function BloodDonation() {
  const navigate = useNavigate();


  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [showServiceDetails, setShowServiceDetails] = useState(true);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [showAllTimeSlots, setShowAllTimeSlots] = useState(false);
  
  // Get current date and time
  const currentDate = new Date();
  const currentDay = currentDate.getDate();
  const currentMonthIndex = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // Format the month and year for display
  const monthYearFormat = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
  const monthYearString = monthYearFormat.format(currentMonth);
  
  // Get days in month
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };
  
  // Get day of week for first day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };
  
  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);
    
    // Adjust for Monday as first day of week (0 = Monday, 6 = Sunday)
    const firstDayAdjusted = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayAdjusted; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  };
  
  // Handle previous month
  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
  
  // Handle next month
  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };
  
  // Handle date selection
  const handleDateSelect = (day) => {
    if (day) {
      const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      setSelectedDate(newDate);
      setSelectedTime(null); // Reset time selection when date changes
    }
  };
  
  // Format date for display
  const formatDate = (date) => {
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    return date.toLocaleDateString('en-US', options);
  };
  
  // Format time in 12-hour format with AM/PM
  const formatTimeAmPm = (hour, minute) => {
    const hourNum = parseInt(hour, 10);
    const isPM = hourNum >= 12;
    const hour12 = hourNum % 12 || 12; // Convert 0 to 12 for 12 AM
    return `${hour12}:${minute} ${isPM ? 'PM' : 'AM'}`;
  };
  
  // Generate all 24 hour time slots in 30 minute increments, formatted as AM/PM
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 0; hour < 24; hour++) {
      slots.push({
        value: `${hour.toString().padStart(2, '0')}:00`,
        display: formatTimeAmPm(hour, '00')
      });
      slots.push({
        value: `${hour.toString().padStart(2, '0')}:30`,
        display: formatTimeAmPm(hour, '30')
      });
    }
    return slots;
  };
  
  // All time slots (24 hours)
  const allTimeSlots = generateTimeSlots();
  
  // Default visible time slots (limited to 10 slots)
  const visibleTimeSlots = showAllTimeSlots ? allTimeSlots : allTimeSlots.slice(22, 32); // 11:00 to 15:30
  
  // Staff members (numbers 1-9)
  const staffMembers = Array.from({ length: 9 }, (_, i) => `${i + 1}`);
  
  // Format selected date and time for display
  const formatSelectedDateTime = () => {
    if (selectedDate && selectedTime) {
      const day = selectedDate.getDate();
      const month = selectedDate.toLocaleDateString('en-US', { month: 'long' });
      const year = selectedDate.getFullYear();
      
      // Find the display format for the selected time
      const timeObj = allTimeSlots.find(slot => slot.value === selectedTime);
      const displayTime = timeObj ? timeObj.display : selectedTime;
      
      return `${day} ${month} ${year} at ${displayTime}`;
    }
    return '';
  };
  
  // Toggle show all time slots
  const toggleShowAllTimeSlots = () => {
    setShowAllTimeSlots(!showAllTimeSlots);
  };
  
  // Calendar days
  const calendarDays = generateCalendarDays();
  
  return (
    <div className="blood-donation-container">
      <Header />
      <h1 className="title">Blood Donation</h1>
      
      <p className="subtitle">Check out our availability and book the date and time that works for you</p>
      
      <div className="divider"></div>
      
      <div className="filter-container">
        <span className="filter-label">Filter by:</span>
        <div className="filter-dropdown">
          <button className="filter-button">
            <span>Staff Member (All)</span>
            <ChevronDown className="icon-small" />
          </button>
          <div className="staff-checkboxes">
            {staffMembers.map((staff, index) => (
              <div key={index} className="staff-checkbox-item">
                <input 
                  type="checkbox" 
                  id={`staff-${index}`} 
                  className="staff-checkbox" 
                />
                <label htmlFor={`staff-${index}`}>{staff}</label>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="main-content">
        <div className="calendar-section">
          <h2 className="section-title">Select a Date and Time</h2>
          
          <div className="divider"></div>
          
          <div className="month-navigation">
            <button onClick={handlePrevMonth} className="nav-button">
              <ChevronLeft className="icon" />
            </button>
            <h3 className="month-year">{monthYearString}</h3>
            <button onClick={handleNextMonth} className="nav-button">
              <ChevronRight className="icon" />
            </button>
          </div>
          
          <div className="calendar">
            <div className="weekdays">
              <div className="weekday">Mon</div>
              <div className="weekday">Tue</div>
              <div className="weekday">Wed</div>
              <div className="weekday">Thu</div>
              <div className="weekday">Fri</div>
              <div className="weekday">Sat</div>
              <div className="weekday">Sun</div>
            </div>
            
            <div className="days-grid">
              {calendarDays.map((day, index) => (
                <div 
                  key={index} 
                  className={`
                    day-cell
                    ${day ? 'day-active' : ''}
                    ${selectedDate && day === selectedDate.getDate() && currentMonth.getMonth() === selectedDate.getMonth() ? 
                      'day-selected' : ''}
                  `}
                  onClick={() => day && handleDateSelect(day)}
                >
                  {day}
                </div>
              ))}
            </div>
          </div>
          
          {selectedDate && (
            <div className="time-selection">
              <h3 className="selected-date">{formatDate(selectedDate)}</h3>
              
              <div className="time-slots">
                {visibleTimeSlots.map((timeObj) => (
                  <button
                    key={timeObj.value}
                    className={`
                      time-slot
                      ${selectedTime === timeObj.value ? 'time-selected' : ''}
                    `}
                    onClick={() => setSelectedTime(timeObj.value)}
                  >
                    {timeObj.display}
                  </button>
                ))}
              </div>
              
              <div className="show-all">
                <button 
                  className="show-all-button"
                  onClick={toggleShowAllTimeSlots}
                >
                  {showAllTimeSlots ? "Show fewer slots" : "Show all slots"}
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="details-section">
          <div className="timezone">
            <h3 className="timezone-text">India Standard Time (GMT+5:30)</h3>
          </div>
          
          <div className="service-details-section">
            <div 
              className="service-details-header"
              onClick={() => setShowServiceDetails(!showServiceDetails)}
            >
              <h3 className="service-details-title">Service Details</h3>
              {showServiceDetails ? 
                <ChevronUp className="icon-small" /> : 
                <ChevronDown className="icon-small" />
              }
            </div>
            
            {showServiceDetails && (
              <div className="service-details-content">
                {selectedDate && selectedTime ? (
                  <>
                    <h4 className="service-name">Blood Donation</h4>
                    <p className="service-datetime">{formatSelectedDateTime()}</p>
                    <p className="service-location">Chiranjeevi Charitable Trust</p>
                    <p className="service-duration">30 min</p>
                  </>
                ) : (
                  <p className="no-selection-message">Please select a date and time to see service details</p>
                )}
              </div>
            )}
          </div>
          
          <div className="preferences">
            <h3 className="preferences-title">Preferences</h3>
            <div className="staff-selection">
              <label className="staff-label">
                Staff Member *
              </label>
              <div className="select-container">
                <select 
                  className="staff-select"
                  value={selectedStaff || ''}
                  onChange={(e) => setSelectedStaff(e.target.value)}
                >
                  <option value=""></option>
                  {staffMembers.map((staff, index) => (
                    <option key={index} value={staff}>{staff}</option>
                  ))}
                </select>
                <ChevronDown className="select-icon" />
              </div>
            </div>
          </div>
          
          
       <button className="blood-centre-button" onClick={() => navigate("/ClientDetails")}>Next</button>

        </div>
      </div>
      <div className="fott"> 
      <Footer />
      </div>
    </div>
  );
}

export default BloodDonation;