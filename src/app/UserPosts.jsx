// app/UserPosts.jsx
"use client";

import React, { useState, useEffect } from 'react';
import styles from './UserPosts.module.css';

function UserPosts({ userId }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Загружаем посты при изменении userId
  useEffect(() => {
    if (userId) {
      setLoading(true);
      setError(null);
      setPosts([]); // Очищаем предыдущие посты

      async function fetchPosts() {
        try {
          const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`);
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
          const data = await response.json();
          setPosts(data);
        } catch (error) {
          setError(error);
          console.error('Error fetching user posts:', error);
        } finally {
          setLoading(false);
        }
      }
      fetchPosts();
    } else {
      // Если userId null или undefined, очищаем блок
      setPosts([]);
    }
  }, [userId]); // Перезапускаем эффект при изменении userId

  // Если userId не выбран, ничего не отображаем
  if (!userId) {
    return null; // Не отображаем ничего, если нет пользователя
  }

  // Отображение загрузки
  if (loading) {
    return <div className={styles.loadingMessage}>Загрузка постов пользователя...</div>;
  }

  // Отображение ошибки
  if (error) {
    return <div className={styles.errorMessage}>Ошибка при загрузке постов: {error.message}</div>;
  }

  // Отображение постов
  return (
    <div className={styles.userPostsContainer}>
      <h2>Посты пользователя</h2>
      {posts.length === 0 && !loading && !error && <p>У пользователя пока нет постов.</p>}
      {posts.map(post => (
        <div key={post.id} className={styles.postItem}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default UserPosts;