import React, { useState } from 'react';
import { formatDate, getDayName } from '../utils/dateUtils';

function DayBlock({ date, tasks, onAddTask, onToggleTask, onDeleteTask }) {
  // Состояние для текста новой задачи
  const [newTaskText, setNewTaskText] = useState('');
  // Состояние для показа/скрытия поля ввода
  const [isAdding, setIsAdding] = useState(false);

  // Функция добавления задачи
  const handleAdd = () => {
    if (newTaskText.trim()) {  // если текст не пустой
      onAddTask(date, newTaskText);  // вызываем функцию из родителя
      setNewTaskText('');  // очищаем поле
      setIsAdding(false);  // закрываем поле ввода
    }
  };

  // При нажатии Enter
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="day-block">
      {/* Заголовок дня: название дня и дата */}
      <div className="day-header">
        <span className="day-name">{getDayName(date)}</span>
        <span className="day-date">{formatDate(date)}</span>
      </div>
      
      {/* Блок для добавления новой задачи */}
      <div className="day-input">
        {isAdding ? (
          // Если режим добавления включен — показываем поле ввода
          <div className="input-wrapper">
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Новая задача..."
              autoFocus
            />
            <button onClick={handleAdd}>✓</button>
            <button onClick={() => setIsAdding(false)}>✕</button>
          </div>
        ) : (
          // Если режим добавления выключен — показываем кнопку "+ Добавить задачу"
          <button 
            className="add-task-button"
            onClick={() => setIsAdding(true)}
          >
            + Добавить задачу
          </button>
        )}
      </div>
      
      {/* Список задач */}
      <div className="day-tasks">
        {tasks && tasks.length > 0 ? (
          // Если задачи есть — показываем их
          tasks.map(task => (
            <div key={task.id} className="task-item">
              <input
                type="checkbox"
                checked={task.isComplited}
                onChange={() => onToggleTask(task.id, task.isComplited)}
                className="task-checkbox"
              />
              <span className={`task-text ${task.isComplited ? 'completed' : ''}`}>
                {task.text}
              </span>
              <button
                className="delete-button"
                onClick={() => onDeleteTask(task.id)}
              >
                ✕
              </button>
            </div>
          ))
        ) : (
          // Если задач нет — показываем сообщение
          <div className="empty-day">Нет задач</div>
        )}
      </div>
    </div>
  );
}

export default DayBlock;