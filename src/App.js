import React, { useState } from 'react';
import './App.css';
import Header from './Header';
import Home from './components/Home';
import Menu from './components/Menu';
import Booking from './components/Booking';
import Events from './components/Events';
import Contacts from './components/Contacts';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch(activeSection) {
      case 'home':
        return <Home setActiveSection={setActiveSection} />;
      case 'menu':
        return <Menu />;
      case 'booking':
        return <Booking />;
      case 'events':
        return <Events />;
      case 'contacts':
        return <Contacts />;
      default:
        return <Home setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="App">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        {renderSection()}
      </main>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Кофейня "Кофе и Книги"</h3>
            <p>Уютное место для любителей кофе и литературы</p>
          </div>
          <div className="footer-section">
            <h4>Контакты</h4>
            <p>📞 8-956-123-00-05</p>
            <p>✉️ KofeiKnigi@mail.ru</p>
            <p>📍 г. Калуга, ул. Автозаводская, 15</p>
          </div>
          <div className="footer-section">
            <h4>Социальные сети</h4>
            <p>Instagram | VK | Facebook</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Кофейня "Кофе и Книги". Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
