import React, { useState, useEffect } from 'react';
import WeekNavigation from './WeekNavigator';
import DayBlock from './DayBlock';
import { getWeekDates, formatYMD } from '../utils/dateUtils';

function WeekPlanner({ apiUrl }) {
  // Состояния
  const [currentMonday, setCurrentMonday] = useState(() => {
    const weekDays = getWeekDates(new Date());
    return weekDays[0]; // понедельник текущей недели
  });
  
  const [weekDays, setWeekDays] = useState(() => getWeekDates(new Date()));
  // eslint-disable-next-line no-unused-vars
  const [tasksByDate, setTasksByDate] = useState({});
  
  const [loading, setLoading] = useState(true);

  // Функция загрузки задач за неделю (пока пустая)
  const fetchTasks = async (monday) => {
  try {
    // Вычисляем воскресенье (понедельник + 6 дней)
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    
    // Форматируем даты в формат YYYY-MM-DD
    const startDate = formatYMD(monday);
    const endDate = formatYMD(sunday);
    
    // Делаем запрос к API
    const response = await fetch(`${apiUrl}/week?start=${startDate}&end=${endDate}`);
    
    if (!response.ok) {
      throw new Error('Ошибка загрузки задач');
    }
    
    const tasks = await response.json();
    
    // Группируем задачи по датам
    const grouped = {};
    tasks.forEach(task => {
      const dateKey = task.date;
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(task);
    });
    
    setTasksByDate(grouped);
    setLoading(false);
  } catch (error) {
    console.error('Ошибка загрузки задач:', error);
    setLoading(false);
  }
};

  // Загружаем задачи при смене недели
  useEffect(() => {
    setLoading(true);
    fetchTasks(currentMonday);
  }, [currentMonday]);

  // Переключение недели
  const goToPrevWeek = () => {
    const newMonday = new Date(currentMonday);
    newMonday.setDate(currentMonday.getDate() - 7);
    setCurrentMonday(newMonday);
    setWeekDays(getWeekDates(newMonday));
  };

  const goToNextWeek = () => {
    const newMonday = new Date(currentMonday);
    newMonday.setDate(currentMonday.getDate() + 7);
    setCurrentMonday(newMonday);
    setWeekDays(getWeekDates(newMonday));
  };

  // Временные заглушки для функций (напишем позже)
 const addTask = async (date, text) => {
  const dateKey = formatYMD(date);
  
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: text,
        date: dateKey,
        isComplited: false
      })
    });
    
    if (!response.ok) {
      throw new Error('Ошибка добавления задачи');
    }
    
    const newTask = await response.json();
    
    // Обновляем локальное состояние
    setTasksByDate(prev => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), newTask]
    }));
  } catch (error) {
    console.error('Ошибка добавления:', error);
  }
};

  const toggleTask = async (taskId, currentStatus, taskDate) => {
  // Сначала находим задачу, которую обновляем
  const tasksForDate = tasksByDate[taskDate] || [];
  const taskToUpdate = tasksForDate.find(t => t.id === taskId);
  
  if (!taskToUpdate) return;
  
  // Оптимистичное обновление: меняем статус сразу в UI
  const updatedTasks = tasksForDate.map(task =>
    task.id === taskId 
      ? { ...task, isComplited: !currentStatus }
      : task
  );
  
  setTasksByDate(prev => ({
    ...prev,
    [taskDate]: updatedTasks
  }));
  
  // Отправляем запрос на сервер
  try {
    const response = await fetch(`${apiUrl}/${taskId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: taskId,
        text: taskToUpdate.text,
        date: taskDate,
        isComplited: !currentStatus
      })
    });
    
    if (!response.ok) {
      // Если ошибка — перезагружаем задачи
      fetchTasks(currentMonday);
    }
  } catch (error) {
    console.error('Ошибка обновления:', error);
    fetchTasks(currentMonday);
  }
};

  const deleteTask = async (taskId, taskDate) => {
  // Оптимистичное удаление: убираем задачу из UI
  const updatedTasks = (tasksByDate[taskDate] || []).filter(task => task.id !== taskId);
  
  setTasksByDate(prev => ({
    ...prev,
    [taskDate]: updatedTasks
  }));
  
  // Отправляем запрос на сервер
  try {
    const response = await fetch(`${apiUrl}/${taskId}`, {
      method: 'DELETE'
    });
    
    if (!response.ok) {
      // Если ошибка — перезагружаем задачи
      fetchTasks(currentMonday);
    }
  } catch (error) {
    console.error('Ошибка удаления:', error);
    fetchTasks(currentMonday);
  }
};

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  return (
  <div className="weekly-planner">
    <WeekNavigation 
      weekDays={weekDays}
      onPrevWeek={goToPrevWeek}
      onNextWeek={goToNextWeek}
    />
    
    <div className="week-grid">
      {/* Верхний ряд: 5 будних дней */}
      <div className="weekdays-row">
        {weekDays.slice(0, 5).map(day => (
          <DayBlock
            key={formatYMD(day)}
            date={day}
            tasks={tasksByDate[formatYMD(day)] || []}
            onAddTask={addTask}
            onToggleTask={(taskId, status) => toggleTask(taskId, status, formatYMD(day))}
            onDeleteTask={(taskId) => deleteTask(taskId, formatYMD(day))}
          />
        ))}
      </div>
      
      {/* Нижний ряд: 2 выходных + свободное место */}
      <div className="weekend-row">
        {weekDays.slice(5, 7).map(day => (
          <DayBlock
            key={formatYMD(day)}
            date={day}
            tasks={tasksByDate[formatYMD(day)] || []}
            onAddTask={addTask}
            onToggleTask={(taskId, status) => toggleTask(taskId, status, formatYMD(day))}
            onDeleteTask={(taskId) => deleteTask(taskId, formatYMD(day))}
          />
        ))}
        <div className="features-placeholder">
          <div className="placeholder-content">
            <span>📌</span>
            <p>Место для заметок</p>
            <p className="placeholder-small">(будущие функции)</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}

export default WeekPlanner;