import React, { Component } from "react";
import Header from "../../heder&footer/Header";
import Footer from "../../heder&footer/Footer";
import './Events.css';

class Events extends Component {
  render() {
    return (
      <div className="events-container">
        <Header />
        <h1>Upcoming Events</h1>
        <p>Join us in upcoming blood donation camps and awareness programs.</p>
        <ul>
          <li><strong>Blood Donation Camp</strong> - March 15, 2025, at City Hospital</li>
          <li><strong>Awareness Webinar</strong> - April 5, 2025, Online</li>
          <li><strong>Charity Run for Blood Donation</strong> - May 20, 2025, Central Park</li>
          <li><strong>Blood Drive</strong> - June 10, 2025, at Community Center</li>
          <li><strong>Blood Donation Seminar</strong> - July 2, 2025, Online</li>
          <li><strong>Walk for Blood Donation</strong> - August 15, 2025, Riverside Park</li>
          <li><strong>Emergency Blood Donation Appeal</strong> - September 8, 2025, Local Radio Announcement</li>
          <li><strong>Youth Blood Donation Initiative</strong> - October 22, 2025, High School Auditorium</li>
          <li><strong>Corporate Blood Donation Day</strong> - November 12, 2025, Business District</li>
          <li><strong>Holiday Blood Donation Campaign</strong> - December 20, 2025, Shopping Mall</li>
          <li><strong>Blood Donation Workshop</strong> - January 18, 2026, Online</li>
          <li><strong>Blood Donation Marathon</strong> - February 5, 2026, City Stadium</li>
          <li><strong>Community Blood Donation Fair</strong> - March 25, 2026, Town Square</li>
        </ul>
        <Footer />
      </div>
    );
  }
}

export default Events;