import React, { useState } from 'react';
import './Contacts.css';

function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }

    // Имитация отправки
    console.log('Contact form data:', formData);
    setSubmitted(true);
    
    setTimeout(() => {
      alert('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'general',
        message: ''
      });
      setSubmitted(false);
    }, 500);
  };

  return (
    <div className="contacts">
      <div className="contacts-header">
        <h1>Контакты</h1>
        <p>Мы всегда рады ответить на ваши вопросы</p>
      </div>

      <div className="contacts-content">
        {/* Левая колонка - информация */}
        <div className="contact-info">
          <div className="info-card">
            <h3>📍 Адрес</h3>
            <p>г. Калуга</p>
            <p>ул. Автозаводская, 15</p>
          </div>

          <div className="info-card">
            <h3>📞 Телефон</h3>
            <p><a href="tel:+79561230005">8-956-123-00-05</a></p>
            <p className="info-hint">Звоните в рабочее время</p>
          </div>

          <div className="info-card">
            <h3>✉️ Email</h3>
            <p><a href="mailto:KofeiKnigi@mail.ru">KofeiKnigi@mail.ru</a></p>
            <p className="info-hint">Ответим в течение 24 часов</p>
          </div>

          <div className="info-card">
            <h3>🕐 Режим работы</h3>
            <p><strong>Понедельник - Пятница:</strong></p>
            <p>08:00 - 19:00</p>
            <p><strong>Суббота - Воскресенье:</strong></p>
            <p>08:00 - 16:00</p>
          </div>

          <div className="info-card social-links">
            <h3>📱 Социальные сети</h3>
            <div className="social-buttons">
              <a href="#" className="social-btn instagram">Instagram</a>
              <a href="#" className="social-btn vk">VKontakte</a>
              <a href="#" className="social-btn facebook">Facebook</a>
              <a href="#" className="social-btn telegram">Telegram</a>
            </div>
          </div>

          {/* Карта с маршрутом */}
          <div className="map-container">
            <img 
              src={`${process.env.PUBLIC_URL}/map.png`} 
              alt="Карта проезда к кофейне" 
              className="map-image"
            />
            <div className="map-overlay-info">
              <p className="map-address">г. Калуга, ул. Автозаводская, 15</p>
              <a href="https://yandex.ru/maps" target="_blank" rel="noopener noreferrer" className="map-link">
                Открыть в Яндекс.Картах
              </a>
            </div>
          </div>
        </div>

        {/* Правая колонка - форма обратной связи */}
        <div className="contact-form-container">
          <h2>Форма обратной связи</h2>
          <p className="form-description">
            Есть вопросы или предложения? Напишите нам, и мы обязательно ответим!
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Ваше имя *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Иван Иванов"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@mail.ru"
                  required
                />
              </div>

              <div className="form-group">
                <label>Телефон</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+7 (999) 123-45-67"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Тема обращения *</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="general">Общий вопрос</option>
                <option value="booking">Бронирование</option>
                <option value="menu">Вопрос по меню</option>
                <option value="events">Мероприятия</option>
                <option value="complaint">Жалоба</option>
                <option value="suggestion">Предложение</option>
              </select>
            </div>

            <div className="form-group">
              <label>Сообщение *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Ваше сообщение..."
                rows="6"
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              {submitted ? 'Отправляется...' : 'Отправить сообщение'}
            </button>
          </form>

          <div className="form-footer">
            <p>
              Отправляя форму, вы соглашаетесь с{' '}
              <a href="#">политикой конфиденциальности</a>
            </p>
          </div>
        </div>
      </div>

      {/* Дополнительная информация */}
      <div className="additional-info">
        <h2>Как нас найти</h2>
        <div className="directions">
          <div className="direction-card">
            <span className="direction-icon">📍</span>
            <h4>Наш адрес</h4>
            <p>г. Калуга, ул. Автозаводская, д. 15. Удобное расположение в центре города</p>
          </div>
          <div className="direction-card">
            <span className="direction-icon">🚗</span>
            <h4>На автомобиле</h4>
            <p>Парковка для гостей кофейни рядом со зданием. Въезд с ул. Автозаводская</p>
          </div>
          <div className="direction-card">
            <span className="direction-icon">🚌</span>
            <h4>Общественный транспорт</h4>
            <p>Остановка "Автозаводская": автобусы и маршрутные такси. Уточняйте актуальные маршруты</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacts;

