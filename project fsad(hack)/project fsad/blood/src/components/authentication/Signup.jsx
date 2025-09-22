// Signup.jsx
import React, { useState } from 'react';
import './Signup.css';

function Signup() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const userData = {
      firstName,
      lastName,
      dob,
      email,
      password
    };

    try {
      const response = await fetch('http://localhost:8080/api/users/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      const result = await response.text();
      if (result.startsWith("Error")) {
        setError(result);
      } else {
        setSuccess('Signup successful!');
        // Clear the form
        setFirstName('');
        setLastName('');
        setDob('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setError("Server error: " + err.message);
    }
  };

  return (
    <div className="signup-container">
      <form onSubmit={handleSubmit} className="signup-form">
        <h1>Sign Up</h1>
        <br />
        {error && <p className="signup-error">{error}</p>}
        {success && <p className="signup-success">{success}</p>}

        <div className="signup-input-group">
          <label className="signup-label">First Name:</label>
          <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required className="signup-input" />
        </div>

        <div className="signup-input-group">
          <label className="signup-label">Last Name:</label>
          <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required className="signup-input" />
        </div>

        <div className="signup-input-group">
          <label className="signup-label">Date of Birth (YYYY-MM-DD):</label>
          <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} required className="signup-input" />
        </div>

        <div className="signup-input-group">
          <label className="signup-label">Email:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="signup-input" />
        </div>

        <div className="signup-input-group">
          <label className="signup-label">Password:</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="signup-input" />
        </div>

        <div className="signup-input-group">
          <label className="signup-label">Confirm Password:</label>
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="signup-input" />
        </div>

        <button type="submit" className="signup-button">Sign Up</button>
      </form>
    </div>
  );
}

export default Signup;
