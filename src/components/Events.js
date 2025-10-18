import React, { useState } from 'react';
import './Events.css';

function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registrationForm, setRegistrationForm] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [registered, setRegistered] = useState(false);

  const upcomingEvents = [
    {
      id: 1,
      title: 'Творческая встреча с Леной Сокол',
      date: '2025-11-15',
      time: '11:30',
      description: 'Тема: «Как стать автором молодежных бестселлеров». Формат: Открытая беседа с автором. Место: Библиотека им. Н.А. Некрасова',
      capacity: 30,
      registered: 18
    },
    {
      id: 2,
      title: 'Встреча с Асей Лавринович',
      date: '2025-11-16',
      time: '13:00',
      description: 'Тема: «О том, как писать истории о первой любви». Место: Библиотека им. Н.А. Некрасова. Важно: Требуется предварительная регистрация',
      capacity: 25,
      registered: 20
    },
    {
      id: 3,
      title: 'Беседа с Ксенией Горбуновой',
      date: '2025-11-20',
      time: '13:00',
      description: 'Тема: «Где рождаются добрые истории». Место: ЦМДБ им. М. Горького',
      capacity: 30,
      registered: 15
    },
    {
      id: 4,
      title: 'Мастер-класс «Ручка-перо»',
      date: '2025-11-22',
      time: '14:30',
      description: 'Научитесь писать настоящим пером. Место: Библиотека им. Н.А. Некрасова',
      capacity: 15,
      registered: 8
    },
    {
      id: 5,
      title: 'Мастер-класс «Ёжик идет в гости»',
      date: '2025-11-23',
      time: '11:00',
      description: 'Творческая мастерская для детей и взрослых. Важно: Необходима предварительная регистрация',
      capacity: 20,
      registered: 16
    },
    {
      id: 6,
      title: 'Презентация альманаха «Действующие лица»',
      date: '2025-11-25',
      time: '14:30',
      description: 'Ведущая: Писательница Евгения Некрасова. Презентация нового литературного альманаха',
      capacity: 35,
      registered: 22
    }
  ];

  const pastEvents = [
    {
      id: 101,
      title: 'Мастер-класс «Осенняя закладка для книг»',
      date: '2025-10-12',
      time: '18:00',
      description: 'Творческая мастерская от «Арт-мастерской». Создание уникальной осенней закладки для книг',
      capacity: 20,
      registered: 20,
      photos: [
        `${process.env.PUBLIC_URL}/event-photo1.jpg`,
        `${process.env.PUBLIC_URL}/event-photo2.jpg`
      ],
      review: 'Прошел с большим успехом! Все участники унесли с собой уникальные авторские закладки.'
    },
    {
      id: 102,
      title: 'Литературный праздник',
      date: '2025-10-15',
      time: '15:00',
      description: 'Место: ЦМДБ им. М. Горького. Программа: Подведение итогов конкурса, награждение победителей',
      capacity: 40,
      registered: 38,
      photos: [
        `${process.env.PUBLIC_URL}/event-photo2.jpg`,
        `${process.env.PUBLIC_URL}/event-photo1.jpg`
      ],
      review: 'Незабываемый вечер в теплой атмосфере! Поздравляем всех победителей литературного конкурса.'
    }
  ];

  const handleRegister = (event) => {
    setSelectedEvent(event);
    setRegistered(false);
  };

  const handleSubmitRegistration = (e) => {
    e.preventDefault();
    
    if (!registrationForm.name || !registrationForm.email || !registrationForm.phone) {
      alert('Пожалуйста, заполните все поля');
      return;
    }

    // Имитация отправки
    console.log('Registration:', { event: selectedEvent, form: registrationForm });
    setRegistered(true);
    
    setTimeout(() => {
      alert(`Вы успешно зарегистрированы на "${selectedEvent.title}"!\n\nПодтверждение отправлено на ${registrationForm.email}`);
      setSelectedEvent(null);
      setRegistrationForm({ name: '', email: '', phone: '' });
    }, 500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRegistrationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="events">
      <div className="events-header">
        <h1>Анонсы культурных событий</h1>
        <p>Встречи с авторами, творческие мастерские и литературные праздники</p>
      </div>

      {/* Предстоящие мероприятия */}
      <section className="upcoming-events">
        <h2>Ближайшие мероприятия</h2>
        <div className="events-grid">
          {upcomingEvents.map(event => (
            <div key={event.id} className="event-card event-card-text">
              <div className="event-content">
                <div className="event-date-badge-inline">
                  <span className="date-day">{new Date(event.date).getDate()}</span>
                  <span className="date-month">
                    {new Date(event.date).toLocaleString('ru', { month: 'short' })}
                  </span>
                </div>
                <h3>{event.title}</h3>
                <div className="event-meta">
                  <span className="event-time">🕐 {event.time}</span>
                  <span className="event-capacity">
                    👥 {event.registered}/{event.capacity}
                  </span>
                </div>
                <p>{event.description}</p>
                <button 
                  className="register-btn"
                  onClick={() => handleRegister(event)}
                  disabled={event.registered >= event.capacity}
                >
                  {event.registered >= event.capacity ? 'Мест нет' : 'Зарегистрироваться'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Архив мероприятий */}
      <section className="past-events">
        <h2>Архив мероприятий</h2>
        <p className="section-subtitle">Фотоотчеты о прошедших событиях</p>
        <div className="events-grid">
          {pastEvents.map(event => (
            <div key={event.id} className="event-card event-card-past">
              <div className="event-content">
                <div className="event-date-badge-inline past">
                  <span className="date-day">{new Date(event.date).getDate()}</span>
                  <span className="date-month">
                    {new Date(event.date).toLocaleString('ru', { month: 'short' })}
                  </span>
                </div>
                <h3>{event.title}</h3>
                <div className="event-meta">
                  <span className="event-time">🕐 {event.time}</span>
                  <span className="event-capacity">
                    👥 {event.registered}/{event.capacity}
                  </span>
                </div>
                <p>{event.description}</p>
                <p className="event-review">✨ {event.review}</p>
                
                {/* Фотоотчет */}
                <div className="event-photos">
                  <h4>📸 Фотоотчет:</h4>
                  <div className="photos-grid">
                    {event.photos.map((photo, index) => (
                      <img 
                        key={index} 
                        src={photo} 
                        alt={`${event.title} - фото ${index + 1}`}
                        className="event-photo"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Модальное окно регистрации */}
      {selectedEvent && (
        <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedEvent(null)}>×</button>
            
            {!registered ? (
              <>
                <h2>Регистрация на мероприятие</h2>
                <h3>{selectedEvent.title}</h3>
                <p className="modal-event-info">
                  📅 {new Date(selectedEvent.date).toLocaleDateString('ru')} в {selectedEvent.time}
                </p>
                
                <form onSubmit={handleSubmitRegistration} className="registration-form">
                  <div className="form-group">
                    <label>Ваше имя *</label>
                    <input
                      type="text"
                      name="name"
                      value={registrationForm.name}
                      onChange={handleInputChange}
                      placeholder="Иван Иванов"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={registrationForm.email}
                      onChange={handleInputChange}
                      placeholder="example@mail.ru"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Телефон *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={registrationForm.phone}
                      onChange={handleInputChange}
                      placeholder="+7 (999) 123-45-67"
                      required
                    />
                  </div>
                  
                  <button type="submit" className="submit-registration-btn">
                    Подтвердить регистрацию
                  </button>
                </form>
              </>
            ) : (
              <div className="registration-success">
                <div className="success-icon">✓</div>
                <h2>Вы зарегистрированы!</h2>
                <p>Подтверждение отправлено на вашу почту</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Events;

