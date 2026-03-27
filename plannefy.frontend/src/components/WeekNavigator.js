import React from 'react';
import { formatWeekRange } from '../utils/dateUtils';

function WeekNavigation({ weekDays, onPrevWeek, onNextWeek }) {
  return (
    <div className="week-navigation">
      <button onClick={onPrevWeek} className="nav-button">
        ← Предыдущая
      </button>
      <span className="week-range">{formatWeekRange(weekDays)}</span>
      <button onClick={onNextWeek} className="nav-button">
        Следующая →
      </button>
    </div>
  );
}

export default WeekNavigation;