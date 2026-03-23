import React from 'react';
import './styles/main.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerRegister = () => {

   const navigate = useNavigate();


   const handleSubmit = async (e) => {
    e.preventDefault();

    const businessName = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;
    const address = e.target.address.value;
    const password = e.target.password.value;

    axios.post("http://localhost:3000/api/auth/food-partner/register",{
        name: businessName,
        contactName,
        phone,
        email,
        address,
        password
    },{
        withCredentials: true
    })
    .then((response) => {
        console.log(response.data);
        navigate("/create-food");
    })
    .catch((err) => {
        console.error("Registration error:", err?.response?.data ?? err);
    })
  }


  return (
    <div className="form-container">
      <h2>Food Partner Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="businessName">Business Name</label>
          <input type="text" id="businessName" name="businessName" required />
        </div>
        <div className="form-group">
          <label htmlFor="contactName">Contact Name</label>
          <input type="text" id="contactName" name="contactName" required />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input type="text" id="phone" name="phone" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="address">Address</label>
          <input type="text" id="address" name="address" required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" required />
        </div>
        <button type="submit">Register</button>
      </form>
      <div className="link">
        <a href="/user/food-partner/login">Already have an account? Login</a>
      </div>
      <div className="link">
        <a href="/user/register">Register as Normal User instead</a>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;