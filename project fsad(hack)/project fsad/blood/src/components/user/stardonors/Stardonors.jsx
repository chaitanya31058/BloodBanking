import React, { useState } from 'react';
import Header from "../../heder&footer/Header"
import Footer from "../../heder&footer/Footer";
import './Stardonors.css';

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');

  
  const donors = [
    { regNo: 1, name: 'John Doe', sex: 'M', age: 30, noTimes: 5, bloodGroup: 'O+', city: 'New York' },
    { regNo: 2, name: 'Jane Smith', sex: 'F', age: 25, noTimes: 3, bloodGroup: 'A-', city: 'Los Angeles' },
    { regNo: 3, name: 'Robert Brown', sex: 'M', age: 40, noTimes: 7, bloodGroup: 'B+', city: 'Chicago' },
    { regNo: 4, name: 'Emily Davis', sex: 'F', age: 22, noTimes: 2, bloodGroup: 'AB+', city: 'Houston' },
    { regNo: 5, name: 'Michael Wilson', sex: 'M', age: 35, noTimes: 6, bloodGroup: 'O-', city: 'Phoenix' },
    { regNo: 6, name: 'Sarah Johnson', sex: 'F', age: 29, noTimes: 4, bloodGroup: 'A+', city: 'New York' },
    { regNo: 7, name: 'David Martinez', sex: 'M', age: 45, noTimes: 8, bloodGroup: 'B-', city: 'Los Angeles' },
    { regNo: 8, name: 'Sophia Anderson', sex: 'F', age: 32, noTimes: 5, bloodGroup: 'AB-', city: 'Chicago' },
    { regNo: 9, name: 'James Thomas', sex: 'M', age: 27, noTimes: 3, bloodGroup: 'O+', city: 'Houston' },
    { regNo: 10, name: 'Olivia White', sex: 'F', age: 31, noTimes: 6, bloodGroup: 'A-', city: 'Phoenix' },
    { regNo: 11, name: 'William Harris', sex: 'M', age: 38, noTimes: 7, bloodGroup: 'B+', city: 'New York' },
    { regNo: 12, name: 'Emma Clark', sex: 'F', age: 24, noTimes: 2, bloodGroup: 'AB+', city: 'Los Angeles' },
    { regNo: 13, name: 'Benjamin Lewis', sex: 'M', age: 42, noTimes: 9, bloodGroup: 'O-', city: 'Chicago' },
    { regNo: 14, name: 'Mia Walker', sex: 'F', age: 28, noTimes: 4, bloodGroup: 'A+', city: 'Houston' },
    { regNo: 15, name: 'Alexander Hall', sex: 'M', age: 36, noTimes: 5, bloodGroup: 'B-', city: 'Phoenix' },
    { regNo: 16, name: 'Charlotte Young', sex: 'F', age: 33, noTimes: 6, bloodGroup: 'AB-', city: 'New York' },
    { regNo: 17, name: 'Daniel King', sex: 'M', age: 29, noTimes: 3, bloodGroup: 'O+', city: 'Los Angeles' },
    { regNo: 18, name: 'Amelia Scott', sex: 'F', age: 26, noTimes: 2, bloodGroup: 'A-', city: 'Chicago' },
    { regNo: 19, name: 'Matthew Green', sex: 'M', age: 41, noTimes: 8, bloodGroup: 'B+', city: 'Houston' },
    { regNo: 20, name: 'Evelyn Adams', sex: 'F', age: 30, noTimes: 5, bloodGroup: 'AB+', city: 'Phoenix' },
    { regNo: 21, name: 'Henry Baker', sex: 'M', age: 34, noTimes: 4, bloodGroup: 'O+', city: 'Miami' },
    { regNo: 22, name: 'Grace Nelson', sex: 'F', age: 27, noTimes: 7, bloodGroup: 'A-', city: 'Dallas' },
    { regNo: 23, name: 'Samuel Carter', sex: 'M', age: 43, noTimes: 2, bloodGroup: 'B+', city: 'Seattle' },
    { regNo: 24, name: 'Chloe Mitchell', sex: 'F', age: 23, noTimes: 6, bloodGroup: 'AB+', city: 'Denver' },
    { regNo: 25, name: 'Patrick Roberts', sex: 'M', age: 39, noTimes: 3, bloodGroup: 'O-', city: 'Boston' },
    { regNo: 26, name: 'Lily Turner', sex: 'F', age: 31, noTimes: 8, bloodGroup: 'A+', city: 'San Francisco' },
    { regNo: 27, name: 'Joseph Phillips', sex: 'M', age: 46, noTimes: 5, bloodGroup: 'B-', city: 'Atlanta' },
    { regNo: 28, name: 'Avery Campbell', sex: 'F', age: 35, noTimes: 9, bloodGroup: 'AB-', city: 'Philadelphia' },
    { regNo: 29, name: 'Ryan Parker', sex: 'M', age: 28, noTimes: 4, bloodGroup: 'O+', city: 'Detroit' },
    { regNo: 30, name: 'Scarlett Evans', sex: 'F', age: 32, noTimes: 2, bloodGroup: 'A-', city: 'Washington' },
    { regNo: 31, name: 'Gabriel Edwards', sex: 'M', age: 44, noTimes: 7, bloodGroup: 'B+', city: 'Austin' },
    { regNo: 32, name: 'Nora Collins', sex: 'F', age: 25, noTimes: 3, bloodGroup: 'AB+', city: 'San Diego' },
    { regNo: 33, name: 'Isaac Stewart', sex: 'M', age: 40, noTimes: 6, bloodGroup: 'O-', city: 'San Jose' },
    { regNo: 34, name: 'Hazel Flores', sex: 'F', age: 29, noTimes: 5, bloodGroup: 'A+', city: 'Baltimore' },
    { regNo: 35, name: 'Leo Morris', sex: 'M', age: 37, noTimes: 8, bloodGroup: 'B-', city: 'Charlotte' },
    { regNo: 36, name: 'Violet Murphy', sex: 'F', age: 33, noTimes: 4, bloodGroup: 'AB-', city: 'Indianapolis' },
    { regNo: 37, name: 'Owen Rivera', sex: 'M', age: 31, noTimes: 2, bloodGroup: 'O+', city: 'Columbus' },
    { regNo: 38, name: 'Stella Cook', sex: 'F', age: 26, noTimes: 9, bloodGroup: 'A-', city: 'Fort Worth' },
    { regNo: 39, name: 'Caleb Rogers', sex: 'M', age: 42, noTimes: 3, bloodGroup: 'B+', city: 'Memphis' },
    { regNo: 40, name: 'Luna Gray', sex: 'F', age: 30, noTimes: 7, bloodGroup: 'AB+', city: 'El Paso' },
    { regNo: 41, name: 'Carter Reed', sex: 'M', age: 38, noTimes: 6, bloodGroup: 'O-', city: 'Nashville' },
    { regNo: 42, name: 'Penelope Bell', sex: 'F', age: 24, noTimes: 5, bloodGroup: 'A+', city: 'Oklahoma City' },
    { regNo: 43, name: 'Julian Watson', sex: 'M', age: 45, noTimes: 4, bloodGroup: 'B-', city: 'Las Vegas' },
    { regNo: 44, name: 'Aurora Powell', sex: 'F', age: 27, noTimes: 8, bloodGroup: 'AB-', city: 'Louisville' },
    { regNo: 45, name: 'Adrian Howard', sex: 'M', age: 33, noTimes: 2, bloodGroup: 'O+', city: 'Portland' },
    { regNo: 46, name: 'Valerie Long', sex: 'F', age: 36, noTimes: 9, bloodGroup: 'A-', city: 'Milwaukee' },
  { regNo: 47, name: 'Miles Foster', sex: 'M', age: 29, noTimes: 3, bloodGroup: 'B+', city: 'Albuquerque' },
  { regNo: 48, name: 'Eleanor Sanders', sex: 'F', age: 31, noTimes: 7, bloodGroup: 'AB+', city: 'Tucson' },
  { regNo: 49, name: 'Jaxon Ross', sex: 'M', age: 41, noTimes: 6, bloodGroup: 'O-', city: 'Fresno' },
  { regNo: 50, name: 'Paisley Woods', sex: 'F', age: 28, noTimes: 5, bloodGroup: 'A+', city: 'Sacramento' },
  { regNo: 51, name: 'Xander Henderson', sex: 'M', age: 35, noTimes: 4, bloodGroup: 'B-', city: 'Kansas City' },
  { regNo: 52, name: 'Presley Coleman', sex: 'F', age: 39, noTimes: 8, bloodGroup: 'AB-', city: 'Long Beach' },
  { regNo: 53, name: 'Elliott Jenkins', sex: 'M', age: 26, noTimes: 2, bloodGroup: 'O+', city: 'Mesa' },
  { regNo: 54, name: 'Rowan Perry', sex: 'F', age: 32, noTimes: 9, bloodGroup: 'A-', city: 'Virginia Beach' },
  { regNo: 55, name: 'Cameron Barnes', sex: 'M', age: 43, noTimes: 3, bloodGroup: 'B+', city: 'Atlanta' },
  { regNo: 56, name: 'Willow Simmons', sex: 'F', age: 29, noTimes: 7, bloodGroup: 'AB+', city: 'Colorado Springs' },
  { regNo: 57, name: 'Theodore Griffin', sex: 'M', age: 37, noTimes: 6, bloodGroup: 'O-', city: 'Miami' },
  { regNo: 58, name: 'Dahlia Hayes', sex: 'F', age: 34, noTimes: 5, bloodGroup: 'A+', city: 'Raleigh' },
  { regNo: 59, name: 'Jasper Reyes', sex: 'M', age: 27, noTimes: 4, bloodGroup: 'B-', city: 'Omaha' },
  { regNo: 60, name: 'Remi Cook', sex: 'F', age: 30, noTimes: 8, bloodGroup: 'AB-', city: 'Minneapolis' },
  { regNo: 61, name: 'Finn Morgan', sex: 'M', age: 40, noTimes: 2, bloodGroup: 'O+', city: 'Tulsa' },
  { regNo: 62, name: 'Brynlee Cooper', sex: 'F', age: 25, noTimes: 9, bloodGroup: 'A-', city: 'Arlington' },
  { regNo: 63, name: 'Elias Bailey', sex: 'M', age: 38, noTimes: 3, bloodGroup: 'B+', city: 'New Orleans' },
  { regNo: 64, name: 'Keira Ward', sex: 'F', age: 31, noTimes: 7, bloodGroup: 'AB+', city: 'Wichita' },
  { regNo: 65, name: 'Adriel Peterson', sex: 'M', age: 42, noTimes: 6, bloodGroup: 'O-', city: 'Cleveland' },
  { regNo: 66, name: 'Lyra Gray', sex: 'F', age: 28, noTimes: 5, bloodGroup: 'A+', city: 'Tampa' },
  { regNo: 67, name: 'Arthur Ramirez', sex: 'M', age: 35, noTimes: 4, bloodGroup: 'B-', city: 'Honolulu' },
  { regNo: 68, name: 'Ember James', sex: 'F', age: 32, noTimes: 8, bloodGroup: 'AB-', city: 'Aurora' },
  { regNo: 69, name: 'Kai Watson', sex: 'M', age: 29, noTimes: 2, bloodGroup: 'O+', city: 'Santa Ana' },
  { regNo: 70, name: 'June Brooks', sex: 'F', age: 36, noTimes: 9, bloodGroup: 'A-', city: 'St. Louis' },
  { regNo: 71, name: 'Jax Kelly', sex: 'M', age: 33, noTimes: 3, bloodGroup: 'B+', city: 'Pittsburgh' },
  { regNo: 72, name: 'Rose Price', sex: 'F', age: 27, noTimes: 7, bloodGroup: 'AB+', city: 'Lexington' },
  { regNo: 73, name: 'Miles Bennett', sex: 'M', age: 40, noTimes: 6, bloodGroup: 'O-', city: 'Anchorage' },
  { regNo: 74, name: 'Oakley Wood', sex: 'F', age: 24, noTimes: 5, bloodGroup: 'A+', city: 'Cincinnati' },
  { regNo: 75, name: 'River Barnes', sex: 'M', age: 37, noTimes: 4, bloodGroup: 'B-', city: 'Newark' },
  { regNo: 76, name: 'Willow Ross', sex: 'F', age: 30, noTimes: 8, bloodGroup: 'AB-', city: 'Plano' },
  { regNo: 77, name: 'Theodore Henderson', sex: 'M', age: 41, noTimes: 2, bloodGroup: 'O+', city: 'Orlando' },
  { regNo: 78, name: 'Dahlia Foster', sex: 'F', age: 28, noTimes: 9, bloodGroup: 'A-', city: 'Irvine' },
  { regNo: 79, name: 'Jasper Sanders', sex: 'M', age: 34, noTimes: 3, bloodGroup: 'B+', city: 'Durham' },
  { regNo: 80, name: 'Remi Powell', sex: 'F', age: 31, noTimes: 7, bloodGroup: 'AB+', city: 'Chula Vista' } 
];

  const filteredDonors = donors.filter(donor =>
    donor.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container">
      <Header />
      <h1>OUR STAR DONORS</h1>
      <input
        type="text"
        className="search-bar"
        placeholder="Search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <table className="table-container">
        <thead>
          <tr>
            <th>S.no</th>
            <th>Reg.No</th>
            <th>Donor Name</th>
            <th>Sex</th>
            <th>Age</th>
            <th>No Times</th>
            <th>Blood Group</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {filteredDonors.map((donor, index) => (
            <tr key={donor.regNo}>
              <td>{index + 1}</td>
              <td>{donor.regNo}</td>
              <td>{donor.name}</td>
              <td>{donor.sex}</td>
              <td>{donor.age}</td>
              <td>{donor.noTimes}</td>
              <td>{donor.bloodGroup}</td>
              <td>{donor.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Footer />
    </div>
  );
};

export default App;
