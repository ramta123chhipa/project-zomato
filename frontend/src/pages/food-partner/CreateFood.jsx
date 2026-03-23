import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './CreateFood.css';

const CreateFood = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    video: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && !file.type.startsWith('video/')) {
      setError('Please select a valid video file');
      return;
    }
    setFormData(prev => ({
      ...prev,
      video: file
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.description || !formData.video) {
      setError('Please fill in all fields and select a video');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('description', formData.description);
      data.append('video', formData.video);

      const response = await axios.post('http://localhost:3000/api/food', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        withCredentials: true
      });

      setSuccess('Food item created successfully!');
      console.log('Food created:', response.data);

      // Reset form
      setFormData({
        name: '',
        description: '',
        video: null
      });
      e.target.reset();

     // Redirect to home or food list after successful creation
      // Optional: navigate to home or food list
      navigate('/');

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create food item');
      console.error('Error creating food:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-food-container">
      <div className="create-food-card">
        <h1>Create Food Item</h1>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit} className="create-food-form">
          <div className="form-group">
            <label htmlFor="name">Food Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter food name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your food item"
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="video">Video</label>
            <div className="file-input-container">
              <input
                type="file"
                id="video"
                name="video"
                accept="video/*"
                onChange={handleFileChange}
                className="file-input"
                required
              />
              <label htmlFor="video" className="file-input-label">
                {formData.video ? formData.video.name : 'Choose video file'}
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Food Item'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateFood;
