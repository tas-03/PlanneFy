import React, { useState } from 'react';

function TaskInput({ onTaskCreated }) {
  // Храним текст новой задачи
  const [text, setText] = useState('');

  // Функция, которая сработает при нажатии Enter
  const handleKeyPress = (event) => {
    // Если нажали Enter (код 13)
    if (event.key === 'Enter') {
      createTask();
    }
  };

  // Функция создания задачи
  const createTask = async () => {
    // Если поле пустое — ничего не делаем
    if (text.trim() === '') return;

    try {
      // Отправляем запрос на сервер
      const response = await fetch('https://localhost:7080/api/task', {
        method: 'POST',           // метод POST — создание
        headers: {
          'Content-Type': 'application/json',  // говорим, что отправляем JSON
        },
        body: JSON.stringify({    // превращаем объект в JSON-строку
          text: text,             // текст задачи
          isComplited: false      // новая задача не выполнена
        })
      });

      // Если запрос успешен
      if (response.ok) {
        setText('');              // очищаем поле ввода
        onTaskCreated();         // говорим родителю (App) обновить список
      }
    } catch (error) {
      console.error('Ошибка:', error);
    }
  };

  return (
    <div style={{ margin: '20px' }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Введите новую задачу..."
        style={{
          width: '300px',
          padding: '10px',
          fontSize: '16px',
          border: '1px solid #ccc',
          borderRadius: '5px'
        }}
      />
    </div>
  );
}

export default TaskInput;