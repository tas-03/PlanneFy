import React, { useState } from 'react';
import WeekNavigation from './WeekNavigator';
import { getWeekDates } from '../utils/dateUtils';


function TestWeek() {
  // Создаем сегодняшнюю дату правильно
  const [currentMonday, setCurrentMonday] = useState(() => {
    const today = new Date(); // создаем дату
    const weekDays = getWeekDates(today);
    return weekDays[0]; // возвращаем понедельник
  });
  
  // Получаем все даты недели на основе понедельника
  const weekDays = getWeekDates(currentMonday);
  
  // Переключение на предыдущую неделю
  const goToPrevWeek = () => {
    const newMonday = new Date(currentMonday);
    newMonday.setDate(currentMonday.getDate() - 7);
    setCurrentMonday(newMonday);
  };
  
  // Переключение на следующую неделю
  const goToNextWeek = () => {
    const newMonday = new Date(currentMonday);
    newMonday.setDate(currentMonday.getDate() + 7);
    setCurrentMonday(newMonday);
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <WeekNavigation 
        weekDays={weekDays}
        onPrevWeek={goToPrevWeek}
        onNextWeek={goToNextWeek}
      />
      <div style={{ marginTop: '20px' }}>
        <h3>Даты этой недели:</h3>
        <ul>
          {weekDays.map((day, index) => (
            <li key={index}>
              {day.toLocaleDateString('ru-RU')}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TestWeek;