import React from 'react';
import WeekPlanner from './components/WeekPlanner';
import './App.css';

function App() {
  const API_URL = 'https://localhost:7080/api/Task';

  return (
    <div className="notebook-page">
      <h1 className="app-title">📅 Еженедельник</h1>
      <WeekPlanner apiUrl={API_URL} />
    </div>
  );
}

export default App;