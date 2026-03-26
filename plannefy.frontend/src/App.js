import React, { useState, useEffect } from 'react';
import TaskInput from './components/TaskInput';  // импортируем наш компонент
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = 'https://localhost:7080/api/Task';

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
      setLoading(false);
    } catch (error) {
      console.error('Ошибка загрузки:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Загрузка...</div>;
  }

  return (
    <div className="App">
      <h1>Планировщик задач</h1>
      
      {/* Компонент ввода задачи */}
      <TaskInput onTaskCreated={fetchTasks} />

      {/* Здесь позже будет список задач */}
      <div>
        {tasks.length === 0 ? (
          <p>Нет задач. Добавьте первую!</p>
        ) : (
          <p>Задач: {tasks.length}</p>
        )}
      </div>
    </div>
  );
}

export default App;