// app/UserDetails.jsx
"use client";

import React, { useState, useEffect } from 'react';
import styles from './UserDetails.module.css'; // Импортируем стили

function UserDetails({ userId, showPostsButton }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [postsButtonVisible, setPostsButtonVisible] = useState(false); // Состояние видимости кнопки

  // Загружаем данные пользователя при изменении userId
  useEffect(() => {
    if (userId) {
      setLoading(true);
      setError(null);
      setUser(null); // Очищаем предыдущего пользователя
      setPostsButtonVisible(false); // Скрываем кнопку постов при смене пользователя

      async function fetchUser() {
        try {
          const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
          const data = await response.json();
          setUser(data);
          setPostsButtonVisible(true); // Показываем кнопку, если данные загружены
        } catch (error) {
          setError(error);
          console.error('Error fetching user details:', error);
        } finally {
          setLoading(false);
        }
      }
      fetchUser();
    } else {
      // Если userId null или undefined, очищаем блок
      setUser(null);
      setPostsButtonVisible(false);
    }
  }, [userId]); // Перезапускаем эффект при изменении userId

  // Если userId не выбран, ничего не отображаем
  if (!userId) {
    return <div className={styles.noUserSelected}>Выберите пользователя из таблицы</div>;
  }

  // Отображение загрузки
  if (loading) {
    return <div className={styles.loadingMessage}>Загрузка информации о пользователе...</div>;
  }

  // Отображение ошибки
  if (error) {
    return <div className={styles.errorMessage}>Ошибка: {error.message}</div>;
  }

  // Отображение деталей пользователя
  return (
    <div className={styles.userDetailsContainer}>
      <h2>Подробная информация о пользователе</h2>
      {user && (
        <>
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Address:</strong> {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
          <p><strong>Company:</strong> {user.company.name}</p>

          {/* Кнопка для отображения постов */}
          {/* `showPostsButton` - это пропс, который мы будем передавать из родителя */}
          {showPostsButton && (
            <button onClick={() => alert('Функция отображения постов будет добавлена!')} className={styles.postsButton}>
              Отобразить посты пользователя
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default UserDetails;