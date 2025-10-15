import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [jobDescription, setJobDescription] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass the job description to the questions page
    navigate('/questions', { state: { jobDescription } });
  };

  return (
    <div className="home-page">
      <h1>Generate Interview Questions</h1>
      <p>Paste the job description below to get started.</p>
      <form onSubmit={handleSubmit}>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Enter job description here..."
          rows="15"
          required
        ></textarea>
        <button type="submit">Generate Questions</button>
      </form>
    </div>
  );
};

export default HomePage;
