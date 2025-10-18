import React from 'react';
import './Header.css';

function Header({ activeSection, setActiveSection }) {
  const menuItems = [
    { id: 'home', label: 'Главная' },
    { id: 'menu', label: 'Меню' },
    { id: 'booking', label: 'Бронирование' },
    { id: 'events', label: 'Мероприятия' },
    { id: 'contacts', label: 'Контакты' }
  ];

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img src="/logo.jpg" alt="Кофе и Книги" />
          <span className="logo-text">Кофе и Книги</span>
        </div>
        <nav className="navigation">
          <ul>
            {menuItems.map(item => (
              <li key={item.id}>
                <button
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={() => setActiveSection(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
