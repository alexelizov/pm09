import React, { useState } from 'react';
import './Booking.css';

function Booking() {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 2,
    name: '',
    phone: '',
    email: '',
    comment: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Валидация
    if (!formData.date || !formData.time || !formData.name || !formData.phone) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }

    // Имитация отправки (в реальном проекте здесь будет API запрос)
    console.log('Booking data:', formData);
    setSubmitted(true);
    
    // Отправка на email (имитация)
    setTimeout(() => {
      alert(`Бронирование подтверждено!\n\nДата: ${formData.date}\nВремя: ${formData.time}\nГостей: ${formData.guests}\n\nПодтверждение отправлено на ${formData.email || formData.phone}`);
    }, 500);
  };

  const resetForm = () => {
    setFormData({
      date: '',
      time: '',
      guests: 2,
      name: '',
      phone: '',
      email: '',
      comment: ''
    });
    setSubmitted(false);
  };

  return (
    <div className="booking">
      <div className="booking-container">
        <div className="booking-info">
          <h1>Бронирование столика</h1>
          <p className="booking-description">
            Забронируйте столик в нашей уютной кофейне и насладитесь атмосферой 
            книг и ароматного кофе. Мы подтвердим вашу бронь по телефону или email.
          </p>
          
          <div className="booking-features">
            <div className="feature">
              <span className="feature-icon">✅</span>
              <div>
                <h3>Быстрое подтверждение</h3>
                <p>В течение 15 минут</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">🪑</span>
              <div>
                <h3>Выбор зоны</h3>
                <p>У окна, в читальном зале или у камина</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">🎁</span>
              <div>
                <h3>Бонус</h3>
                <p>Комплимент от заведения при бронировании</p>
              </div>
            </div>
          </div>

          <div className="booking-contacts">
            <h3>Или позвоните нам:</h3>
            <p className="phone">📞 8-956-123-00-05</p>
            <p className="work-hours">Пн-Пт: 08:00 - 19:00 | Сб-Вс: 08:00 - 16:00</p>
          </div>
        </div>

        <div className="booking-form-container">
          {!submitted ? (
            <form className="booking-form" onSubmit={handleSubmit}>
              <h2>Форма бронирования</h2>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Дата *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Время *</label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Выберите время</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Количество гостей *</label>
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  min="1"
                  max="12"
                  required
                />
              </div>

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

              <div className="form-group">
                <label>Телефон *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+7 (999) 123-45-67"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@mail.ru"
                />
              </div>

              <div className="form-group">
                <label>Комментарий</label>
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleChange}
                  placeholder="Особые пожелания (место у окна, детский стульчик и т.д.)"
                  rows="3"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Забронировать столик
              </button>
            </form>
          ) : (
            <div className="booking-success">
              <div className="success-icon">✓</div>
              <h2>Бронирование успешно отправлено!</h2>
              <p>Мы свяжемся с вами в ближайшее время для подтверждения.</p>
              <div className="booking-details">
                <p><strong>Дата:</strong> {formData.date}</p>
                <p><strong>Время:</strong> {formData.time}</p>
                <p><strong>Гостей:</strong> {formData.guests}</p>
                <p><strong>Имя:</strong> {formData.name}</p>
              </div>
              <button onClick={resetForm} className="new-booking-btn">
                Создать новое бронирование
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Booking;

