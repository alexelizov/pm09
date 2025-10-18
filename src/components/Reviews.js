import React, { useState } from 'react';
import './Reviews.css';

function Reviews() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: 'Марина',
      date: '2025-10-15',
      rating: 5,
      text: 'Зашла сюда спонтанно, проходя мимо, и не пожалела! Атмосфера очень уютная, играет приятная музыка, нет навязчивого шума. Бариста встретила с улыбкой, помогла определиться с выбором — я взяла раф с карамелью. Кофе приготовили буквально за 5 минут, напиток получился просто божественный — насыщенный, с приятным ароматом и идеальным балансом сладости. Обязательно вернусь ещё!',
      avatar: '👩'
    },
    {
      id: 2,
      name: 'Ольга',
      date: '2025-10-12',
      rating: 5,
      text: 'Посещаю эту кофейню уже второй месяц подряд, практически каждый день. Здесь работает замечательный бариста, который всегда помнит мои предпочтения и готовит идеальный эспрессо. Особенно радует, что в кофейне чисто и аккуратно, есть удобные столики, где можно спокойно поработать с ноутбуком. Ценник более чем адекватный, а качество напитков на высоте. Рекомендую всем!',
      avatar: '👩‍💼'
    },
    {
      id: 3,
      name: 'Сергей',
      date: '2025-10-10',
      rating: 5,
      text: 'Отмечали с подругами день рождения, выбрали эту кофейню из-за хороших отзывов. Не прогадали! Персонал был внимателен и дружелюбен, быстро обслужили всю нашу компанию. Брали разные напитки — от классического капучино до экзотического бамбла, все оказались превосходными. Десерты тоже не подвели, особенно впечатлил шоколадный торт. Атмосфера располагала к общению, музыка не мешала разговаривать. Однозначно будем приходить ещё!',
      avatar: '👨'
    }
  ]);

  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    text: ''
  });

  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReview(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!newReview.name || !newReview.text) {
      alert('Пожалуйста, заполните все поля');
      return;
    }

    const review = {
      id: reviews.length + 1,
      name: newReview.name,
      date: new Date().toISOString().split('T')[0],
      rating: parseInt(newReview.rating),
      text: newReview.text,
      avatar: '😊'
    };

    setReviews([review, ...reviews]);
    setNewReview({ name: '', rating: 5, text: '' });
    setShowForm(false);
    alert('Спасибо за ваш отзыв!');
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(rating);
  };

  const averageRating = (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="reviews">
      <div className="reviews-header">
        <h1>Отзывы наших гостей</h1>
        <p>Мы ценим каждое мнение и стараемся становиться лучше</p>
        <div className="rating-summary">
          <div className="average-rating">
            <span className="rating-number">{averageRating}</span>
            <span className="rating-stars">{renderStars(Math.round(averageRating))}</span>
          </div>
          <div className="rating-info">
            <p>{reviews.length} отзывов</p>
          </div>
        </div>
      </div>

      <div className="reviews-container">
        <div className="reviews-list">
          <div className="reviews-actions">
            <button 
              className="write-review-btn"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? 'Отменить' : '✍️ Написать отзыв'}
            </button>
          </div>

          {showForm && (
            <div className="review-form-container">
              <form className="review-form" onSubmit={handleSubmit}>
                <h3>Поделитесь своим впечатлением</h3>
                
                <div className="form-group">
                  <label>Ваше имя *</label>
                  <input
                    type="text"
                    name="name"
                    value={newReview.name}
                    onChange={handleInputChange}
                    placeholder="Иван Иванов"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Оценка *</label>
                  <div className="rating-input">
                    {[5, 4, 3, 2, 1].map(star => (
                      <label key={star} className="star-label">
                        <input
                          type="radio"
                          name="rating"
                          value={star}
                          checked={newReview.rating === star}
                          onChange={handleInputChange}
                        />
                        <span className={`star ${newReview.rating >= star ? 'selected' : ''}`}>⭐</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Ваш отзыв *</label>
                  <textarea
                    name="text"
                    value={newReview.text}
                    onChange={handleInputChange}
                    placeholder="Расскажите о вашем визите..."
                    rows="4"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-review-btn">
                  Опубликовать отзыв
                </button>
              </form>
            </div>
          )}

          <div className="reviews-grid">
            {reviews.map(review => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <div className="reviewer-info">
                    <span className="reviewer-avatar">{review.avatar}</span>
                    <div>
                      <h4>{review.name}</h4>
                      <p className="review-date">
                        {new Date(review.date).toLocaleDateString('ru', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="review-rating">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="review-text">{review.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="reviews-sidebar">
          <div className="sidebar-card">
            <h3>Почему нам доверяют?</h3>
            <ul className="trust-list">
              <li>🏆 Более 500 довольных гостей</li>
              <li>⭐ Средняя оценка {averageRating}/5</li>
              <li>☕ Лучший кофе в городе по версии гостей</li>
              <li>📚 Библиотека из 1000+ книг</li>
              <li>🎨 Еженедельные мероприятия</li>
            </ul>
          </div>

          <div className="sidebar-card">
            <h3>Оставьте отзыв и получите</h3>
            <div className="promo-offer">
              <div className="promo-icon">🎁</div>
              <p>Скидка 10% на следующий визит</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reviews;

