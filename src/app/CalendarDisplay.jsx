// app/CalendarDisplay.jsx

import React from 'react';
import './CalendarDisplay.css'; // Импортируем стили для календаря

function CalendarDisplay({ date }) {
  if (!date || isNaN(date.getTime())) {
    return <div className="calendar-error">Некорректная дата</div>;
  }

  const year = date.getFullYear();
  const month = date.getMonth(); // 0 - январь, 11 - декабрь

  // Названия месяцев (на русском)
  const monthNames = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
  ];

  // Названия дней недели (на русском)
  const dayNames = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

  // Получаем первый день месяца и последний день предыдущего месяца
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDateOfMonth = new Date(year, month + 1, 0); // 0-й день следующего месяца - это последний день текущего
  const daysInMonth = lastDateOfMonth.getDate();

  // Определяем, на какой день недели приходится первый день месяца (0 - воскресенье, 1 - понедельник...)
  // Нужно сделать так, чтобы 1 (понедельник) был первым днем
  const firstDayOfWeek = (firstDayOfMonth.getDay() === 0 ? 7 : firstDayOfMonth.getDay()); // 1=Пн, 7=Вс

  // Создаем массив ячеек календаря
  const calendarCells = [];

  for (let i = 1; i < firstDayOfWeek; i++) {
    calendarCells.push(<div key={`empty-${i}`} className="calendar-cell empty"></div>);
  }

  // Добавляем дни месяца
  for (let day = 1; day <= daysInMonth; day++) {
    calendarCells.push(
      <div key={day} className="calendar-cell">
        {day}
      </div>
    );
  }

  return (
    <div className="calendar-wrapper">
      <h2>{monthNames[month]} {year}</h2>
      <div className="calendar-header">
        {dayNames.map((dayName, index) => (
          <div key={index} className="calendar-header-cell">{dayName}</div>
        ))}
      </div>
      <div className="calendar-grid">
        {calendarCells}
      </div>
    </div>
  );
}

export default CalendarDisplay;