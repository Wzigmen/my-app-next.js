// app/CalendarPicker.jsx
"use client"; // Так как используем useState и обработчики событий

import React, { useState } from 'react';
import CalendarDisplay from './CalendarDisplay'; // Импортируем статический компонент
import './CalendarPicker.css'; // Импортируем стили для picker

function CalendarPicker() {
  // Инициализируем дату текущим месяцем и годом
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const handleMonthChange = (event) => {
    const [year, month] = event.target.value.split('-').map(Number);
    // Месяцы в Date() начинаются с 0, поэтому вычитаем 1
    setSelectedDate(new Date(year, month - 1, 1));
  };

  // Форматируем текущую дату для значения input type="month" (YYYY-MM)
  const currentMonthValue = `${selectedDate.getFullYear()}-${(selectedDate.getMonth() + 1).toString().padStart(2, '0')}`;

  return (
    <div className="calendar-picker-container">
      <div className="input-container">
        <label htmlFor="month-year-picker">Выберите месяц и год: </label>
        <input
          type="month"
          id="month-year-picker"
          value={currentMonthValue}
          onChange={handleMonthChange}
          className="month-input"
        />
      </div>

      {/* Отображаем CalendarDisplay, передавая ему выбранную дату */}
      <CalendarDisplay date={selectedDate} />
    </div>
  );
}

export default CalendarPicker;