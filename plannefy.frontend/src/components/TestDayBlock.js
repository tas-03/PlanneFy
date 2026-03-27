import React, { useState } from 'react';
import DayBlock from './DayBlock';

function TestDayBlock() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Купить молоко', isComplited: false },
    { id: 2, text: 'Позвонить маме', isComplited: true },
    { id: 3, text: 'Сделать домашку', isComplited: false },
  ]);
  
  const today = new Date();
  
  const handleAddTask = (date, text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      isComplited: false
    };
    setTasks([...tasks, newTask]);
    console.log('Добавлена задача:', text, 'на дату:', date);
  };
  
  const handleToggleTask = (taskId, currentStatus) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, isComplited: !currentStatus }
        : task
    ));
  };
  
  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };
  
  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Тест компонента DayBlock</h2>
      <DayBlock 
        date={today}
        tasks={tasks}
        onAddTask={handleAddTask}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
}

export default TestDayBlock;