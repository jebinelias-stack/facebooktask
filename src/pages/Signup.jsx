import React from 'react';
import './signup.css';
import { Link } from 'react-router';

function Signup() {

  function generateDays() {
    const days = [];
    for (let i = 1; i <= 31; i++) {
      days.push(<option key={i} value={i}>{i}</option>);
    }
    return days;
  }

  function generateYears() {
    const years = [];
    for (let i = 1980; i <= 2025; i++) {
      years.push(<option key={i} value={i}>{i}</option>);
    }
    return years;
  }

  return (
    <div className="main">
      <h1 className='fb'>Facebook</h1>
      <div className="signup">
        <div className="header">
        <h1 style={{top:'0px'}}>Create a new account</h1>
        <h4>It's quick and easy.</h4>
        </div>
        <div className="name-inputs"> 
        <input type="text" placeholder="First Name" />
        <input type="text" placeholder="Surname" />
        </div>
        <h6 className='DOB'>Date of Birth</h6>
        <div className="date-of-birth">
        <select id="day" name="day">
          <option value="">Day</option>
          {generateDays()}
        </select>

        <select id="month" name="month">
          <option value="">Month</option>
          <option value="1">January</option>
          <option value="2">February</option>
          <option value="3">March</option>
          <option value="4">April</option>
          <option value="5">May</option>
          <option value="6">June</option>
          <option value="7">July</option>
          <option value="8">August</option>
          <option value="9">September</option>
          <option value="10">October</option>
          <option value="11">November</option>
          <option value="12">December</option>
        </select>

        <select id="year" name="year">
          <option value="">Year</option>
          {generateYears()}
        </select>
        </div>
        <h6 className='DOB'>Gender</h6>
        <div className="gender-options">
        <input type="radio" name="gender" value="male" /> Male
        <input type="radio" name="gender" value="female" /> Female
        <input type="radio" name="gender" value="other" /> Other
        </div>
        <div className="contact-info">
        <input type="text or number" placeholder="Email address or phone number" />
        <input type="password" placeholder=" New Password" />
        </div>

        <button type="submit">Sign Up</button>
        <Link to="/" className='link'>Already have an account?</Link>
      </div>
    </div>
  );
}

export default Signup;

