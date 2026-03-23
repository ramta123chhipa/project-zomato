import React from 'react';
import './styles/main.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserRegister = () => {

  const navigate = useNavigate();
 
    const handlesubmit = async(e) => {
      e.preventDefault();
      const firstName = e.target.firstName.value;
      const lastName = e.target.lastName.value;
      const email = e.target.email.value;
      const password = e.target.password.value;

      const response = await axios.post("http://localhost:3000/api/auth/user/register",{
        fullName: firstName + " " + lastName,
        email,
        password
      },{
        withCredentials: true
      })

      console.log(response.data);

      navigate("/")
    };
     return (
    <div className="form-container">
      <h2>User Register</h2>
      <form onSubmit={handlesubmit}>
        <div className="form-group">
          <label htmlFor="firstName">First Name</label>
          <input type="text" id="firstName" name="firstName" required />
        </div>
        <div className="form-group">
          <label htmlFor="lastName">Last Name</label>
          <input type="text" id="lastName" name="lastName" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" required />
        </div>
        <button type="submit">Register</button>
      </form>
      <div className="link">
        <a href="/user/login">Already have an account? Login</a>
      </div>
      <div className="link">
        <a href="/user/food-partner/register">Register as Food Partner instead</a>
      </div>
    </div>
  );
};

export default UserRegister;