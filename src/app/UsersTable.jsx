"use client";

import React, { useState, useEffect } from 'react';
import UserDetails from './UserDetails'; 
import UserPosts from './UserPosts';
import styles from './UsersTable.module.css';

function UsersTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    setDataLoaded(false);
    setSelectedUserId(null); // Сбрасываем выбранного пользователя при новой загрузке

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      setUsers(data);
      setDataLoaded(true);
    } catch (error) {
      setError(error);
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadClick = () => {
    fetchUsers();
  };

  const handleUserSelect = (userId) => {
    setSelectedUserId(userId); // Устанавливаем выбранного пользователя
  };

  return (
    <div className={styles.usersAppContainer}>
      <h1>Список Пользователей</h1>

      {!dataLoaded && !loading && (
        <button onClick={handleLoadClick} className={styles.loadButton}>
          Загрузить пользователей
        </button>
      )}

      {loading && <div className={styles.loadingMessage}>Загрузка пользователей...</div>}
      {error && <div className={styles.errorMessage}>Ошибка при загрузке пользователей: {error.message}</div>}

      {dataLoaded && (
        <div className={styles.mainContentWrapper}>
          {/* Таблица пользователей */}
          <div className={styles.usersTableContainer}>
            <h2>Все пользователи</h2>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>City</th>
                  <th>Action</th> {/* Столбец для кнопки выбора */}
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.address.city}</td>
                    <td>
                      <button
                        onClick={() => handleUserSelect(user.id)}
                        className={styles.selectUserButton}
                        disabled={selectedUserId === user.id} // Блокируем кнопку, если пользователь уже выбран
                      >
                        Выбрать
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Блок для подробной информации и постов */}
          <div className={styles.detailsAndPostsWrapper}>
            {/* Компонент UserDetails */}
            <UserDetails userId={selectedUserId} showPostsButton={!!selectedUserId} />

            {/* Компонент UserPosts (будет отображаться только если selectedUserId выбран) */}
            <UserPosts userId={selectedUserId} />
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersTable;