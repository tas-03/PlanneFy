// Форматирует дату в строку вида "2025-04-15"
export const formatYMD = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Показывает дату красиво: "15 апреля"
export const formatDate = (date) => {
  const months = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];
  const day = date.getDate();
  const month = months[date.getMonth()];
  return `${day} ${month}`;
};

// Показывает день недели: "ПН", "ВТ" и т.д.
export const getDayName = (date) => {
  const days = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
  return days[date.getDay()];
};

// Получает массив из 7 дат (понедельник, вторник, ..., воскресенье)
export const getWeekDates = (currentDate) => {
  let date;
  if (currentDate instanceof Date) {
    date = new Date(currentDate);
  } else {
    date = new Date();
  }
  
  const dayOfWeek = date.getDay();
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  
  const monday = new Date(date);
  monday.setDate(date.getDate() + diffToMonday);
  monday.setHours(0, 0, 0, 0);
  
  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    weekDays.push(day);
  }
  
  return weekDays;
};

// Форматирует диапазон дат для отображения: "13 - 19 апреля 2025"
export const formatWeekRange = (weekDays) => {
  if (!weekDays || weekDays.length === 0) return '';
  
  const months = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];
  
  const start = weekDays[0];
  const end = weekDays[6];
  
  const startDay = start.getDate();
  const startMonth = months[start.getMonth()];
  
  const endDay = end.getDate();
  const endMonth = months[end.getMonth()];
  const endYear = end.getFullYear();
  
  return `${startDay} ${startMonth} - ${endDay} ${endMonth} ${endYear}`;
};