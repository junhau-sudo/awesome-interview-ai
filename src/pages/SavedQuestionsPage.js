import React, { useState, useEffect } from 'react';
import './SavedQuestionsPage.css';

const SavedQuestionsPage = () => {
  const [savedQuestions, setSavedQuestions] = useState([]);

  useEffect(() => {
    const questions = JSON.parse(localStorage.getItem('savedQuestions')) || [];
    setSavedQuestions(questions);
  }, []);

  const handleNotesChange = (index, notes) => {
    const updatedQuestions = [...savedQuestions];
    updatedQuestions[index].notes = notes;
    setSavedQuestions(updatedQuestions);
  };

  const handleSaveNotes = (index) => {
    localStorage.setItem('savedQuestions', JSON.stringify(savedQuestions));
    alert('Notes saved!');
  };

  const handleDeleteQuestion = (index) => {
    const updatedQuestions = savedQuestions.filter((_, i) => i !== index);
    setSavedQuestions(updatedQuestions);
    localStorage.setItem('savedQuestions', JSON.stringify(updatedQuestions));
    alert('Question deleted!');
  };

  return (
    <div className="saved-questions-page">
      <h1>Saved Questions</h1>
      {savedQuestions.length > 0 ? (
        <div className="saved-questions-list">
          {savedQuestions.map((item, index) => (
            <div key={index} className="saved-question-item">
              <p className="question-text">{item.question}</p>
              <textarea
                value={item.notes}
                onChange={(e) => handleNotesChange(index, e.target.value)}
                placeholder="Your notes..."
                rows="4"
              ></textarea>
              <div className="button-group">
                <button className="save-notes-btn" onClick={() => handleSaveNotes(index)}>Save Notes</button>
                <button className="delete-btn" onClick={() => handleDeleteQuestion(index)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>No questions saved yet.</p>
      )}
    </div>
  );
};

export default SavedQuestionsPage;
