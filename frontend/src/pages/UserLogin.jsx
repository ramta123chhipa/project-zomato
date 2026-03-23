import React from 'react';
import './styles/main.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserLogin = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/user/login",
        { email, password },
        { withCredentials: true }
      );

      console.log("Login response:", response.data);
      navigate("/");
    } catch (err) {
      console.error("Login error:", err?.response?.data ?? err);
    }
  };
  return (
    <div className="form-container">
      <h2>User Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" required />
        </div>
        <button type="submit">Login</button>
      </form>
      <div className="link">
        <a href="/user/register">Don't have an account? Register</a>
      </div>
      <div className="link">
        <a href="/user/food-partner/login">Food Partner? Login here</a>
      </div>
      <div className="link">
        <a href="/user/food-partner/register">Register as Food Partner</a>
      </div>
    </div>
  );
};

export default UserLogin;