import React, { useState, useEffect } from 'react';
import './Home.css';

function Home({ setActiveSection }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Акция! Скидка 20% в будние дни',
      description: 'С понедельника по пятницу с 14:00 до 17:00 на все кофейные напитки',
      image: `${process.env.PUBLIC_URL}/hero-bg.jpg`,
      type: 'promo'
    },
    {
      title: 'Новинка в меню: Раф кофе',
      description: 'Попробуйте наш авторский сливочный напиток с ванилью',
      image: `${process.env.PUBLIC_URL}/coffee-special1.jpg`,
      type: 'new'
    },
    {
      title: 'Встречи с авторами каждую неделю',
      description: 'Творческие беседы и мастер-классы в нашей кофейне',
      image: `${process.env.PUBLIC_URL}/hero-bg.jpg`,
      type: 'event'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="home">
      {/* Слайдер */}
      <section className="slider">
        <div className="slider-container">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="slide-overlay"></div>
              <div className="slide-content">
                <span className={`slide-badge slide-badge-${slide.type}`}>
                  {slide.type === 'promo' && '🎉 Акция'}
                  {slide.type === 'new' && '✨ Новинка'}
                  {slide.type === 'event' && '📅 Событие'}
                </span>
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
              </div>
            </div>
          ))}
          <div className="slider-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Перейти к слайду ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Концепция кофейни */}
      <section className="concept">
        <div className="concept-content">
          <h1>Добро пожаловать в "Кофе и Книги"</h1>
          <p className="concept-subtitle">Уютное место для любителей кофе и литературы</p>
          <p className="concept-description">
            Наша кофейня — это гармоничное пространство, где каждый гость может погрузиться 
            в мир любимых книг за чашечкой ароматного кофе, наслаждаясь атмосферой спокойствия 
            и умиротворения.
          </p>
          <p className="concept-description">
            Уютные кресла, тщательно подобранная коллекция литературы и безупречный кофе создают 
            особую атмосферу, где время словно замедляется, позволяя отвлечься от суеты и погрузиться 
            в чтение.
          </p>
          <p className="concept-description">
            Мы создали идеальное место для тех, кто ценит интеллектуальный досуг: здесь можно не только 
            насладиться великолепным кофе, но и провести время с пользой, листая страницы любимых книг 
            в комфортной обстановке.
          </p>
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">☕</div>
              <h3>Отборный кофе</h3>
              <p>Зерна из лучших регионов мира, обжаренные специально для нас</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Библиотека</h3>
              <p>Более 1000 книг на любой вкус для чтения прямо у нас</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Мероприятия</h3>
              <p>Встречи с авторами, книжные клубы и творческие вечера</p>
            </div>
          </div>
        </div>
      </section>

      {/* Призывы к действию */}
      <section className="cta-section">
        <div className="cta-container">
          <button className="cta-button primary" onClick={() => setActiveSection('menu')}>
            <span className="cta-icon">📖</span>
            Посмотреть меню
          </button>
          <button className="cta-button secondary" onClick={() => setActiveSection('booking')}>
            <span className="cta-icon">🪑</span>
            Забронировать столик
          </button>
          <button className="cta-button tertiary" onClick={() => setActiveSection('contacts')}>
            <span className="cta-icon">📍</span>
            Контакты
          </button>
        </div>
      </section>

      {/* Отзывы клиентов */}
      <section className="reviews-section">
        <div className="reviews-container">
          <h2 className="reviews-title">Отзывы наших гостей</h2>
          <div className="reviews-grid">
            <div className="review-card">
              <div className="review-avatar">👩</div>
              <div className="review-content">
                <h3 className="review-name">Марина</h3>
                <div className="review-rating">⭐⭐⭐⭐⭐</div>
                <p className="review-text">
                  Зашла сюда спонтанно, проходя мимо, и не пожалела! Атмосфера очень уютная, играет приятная музыка, 
                  нет навязчивого шума. Бариста встретила с улыбкой, помогла определиться с выбором — я взяла раф 
                  с карамелью. Кофе приготовили буквально за 5 минут, напиток получился просто божественный — 
                  насыщенный, с приятным ароматом и идеальным балансом сладости. Обязательно вернусь ещё!
                </p>
                <p className="review-date">15 октября 2025</p>
              </div>
            </div>

            <div className="review-card">
              <div className="review-avatar">👩‍💼</div>
              <div className="review-content">
                <h3 className="review-name">Ольга</h3>
                <div className="review-rating">⭐⭐⭐⭐⭐</div>
                <p className="review-text">
                  Посещаю эту кофейню уже второй месяц подряд, практически каждый день. Здесь работает замечательный 
                  бариста, который всегда помнит мои предпочтения и готовит идеальный эспрессо. Особенно радует, 
                  что в кофейне чисто и аккуратно, есть удобные столики, где можно спокойно поработать с ноутбуком. 
                  Ценник более чем адекватный, а качество напитков на высоте. Рекомендую всем!
                </p>
                <p className="review-date">12 октября 2025</p>
              </div>
            </div>

            <div className="review-card">
              <div className="review-avatar">👨</div>
              <div className="review-content">
                <h3 className="review-name">Сергей</h3>
                <div className="review-rating">⭐⭐⭐⭐⭐</div>
                <p className="review-text">
                  Отмечали с подругами день рождения, выбрали эту кофейню из-за хороших отзывов. Не прогадали! 
                  Персонал был внимателен и дружелюбен, быстро обслужили всю нашу компанию. Брали разные напитки — 
                  от классического капучино до экзотического бамбла, все оказались превосходными. Десерты тоже не подвели, 
                  особенно впечатлил шоколадный торт. Атмосфера располагала к общению, музыка не мешала разговаривать. 
                  Однозначно будем приходить ещё!
                </p>
                <p className="review-date">10 октября 2025</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Быстрая информация */}
      <section className="quick-info">
        <div className="info-grid">
          <div className="info-item">
            <h3>Время работы</h3>
            <p>Пн-Пт: 08:00 - 19:00</p>
            <p>Сб-Вс: 08:00 - 16:00</p>
          </div>
          <div className="info-item">
            <h3>Адрес</h3>
            <p>г. Калуга</p>
            <p>ул. Автозаводская, 15</p>
          </div>
          <div className="info-item">
            <h3>Бесплатный Wi-Fi</h3>
            <p>Для всех посетителей</p>
            <p>Пароль: CoffeeBooks2025</p>
          </div>
          <div className="info-item">
            <h3>Доставка</h3>
            <p>Заказ от 500₽</p>
            <p>Время доставки: 30-60 мин</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

