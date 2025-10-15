import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './QuestionsPage.css';

const QuestionsPage = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const { jobDescription } = location.state || {};

  useEffect(() => {
    if (jobDescription) {
      // Simulate API call to generate questions
      setTimeout(() => {
        const generatedQuestions = [
          'Tell me about a challenging project you worked on.',
          'How do you handle tight deadlines?',
          'What are your salary expectations?',
          'Where do you see yourself in 5 years?',
          'Why do you want to work for our company?',
        ];
        setQuestions(generatedQuestions);
        setLoading(false);
      }, 2000);
    } else {
      setLoading(false);
    }
  }, [jobDescription]);

  const handleSaveQuestion = (question) => {
    const savedQuestions = JSON.parse(localStorage.getItem('savedQuestions')) || [];
    if (!savedQuestions.find(q => q.question === question)) {
      savedQuestions.push({ question, notes: '' });
      localStorage.setItem('savedQuestions', JSON.stringify(savedQuestions));
      alert('Question saved!');
    } else {
      alert('Question already saved.');
    }
  };

  return (
    <div className="questions-page">
      <h1>Interview Questions</h1>
      {jobDescription ? (
        <>
          {loading ? (
            <div className="loader"></div>
          ) : (
            <div className="questions-list">
              {questions.map((q, index) => (
                <div key={index} className="question-item">
                  <p>{q}</p>
                  <button onClick={() => handleSaveQuestion(q)}>Save</button>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <p>No job description provided. Please go back to the <a href="/">home page</a> to enter one.</p>
      )}
    </div>
  );
};

export default QuestionsPage;
