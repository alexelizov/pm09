import React, { useState } from 'react';
import './Menu.css';

function Menu() {
  const [activeCategory, setActiveCategory] = useState('coffee');
  const [activeFilter, setActiveFilter] = useState('all');

  const menuData = {
    coffee: [
      { id: 1, name: 'Эспрессо', price: 150, description: 'Классический итальянский кофе, крепкий и насыщенный', image: '/coffee-espresso.jpg', tags: ['classic'] },
      { id: 2, name: 'Капучино', price: 220, description: 'С нежной молочной пенкой и посыпкой корицы', image: '/coffee-cappuccino.jpg', tags: ['classic', 'milk'] },
      { id: 3, name: 'Раф кофе', price: 280, description: 'Авторский сливочный напиток с ванилью', image: '/coffee-special1.jpg', tags: ['signature'] },
      { id: 4, name: 'Айс-латте', price: 290, description: 'Освежающий холодный кофейный напиток со льдом', image: '/%D0%9A%D0%BE%D1%84%D0%B5-%D0%B4%D0%BB%D1%8F-%D0%BB%D0%B0%D1%82%D1%82%D0%B5.jpg', tags: ['signature'] }
    ],
    desserts: [
      { id: 9, name: 'Чизкейк с ягодами', price: 340, description: 'Нежный творожный торт с клубникой и черникой', image: '/dessert-cake.jpg', tags: ['classic'] },
      { id: 10, name: 'Ассорти пирожных', price: 280, description: 'Французские пирожные с разными начинками', image: '/dessert-pastry.jpg', tags: ['classic'] },
      { id: 11, name: 'Веганский омлет', price: 320, description: 'Полезный завтрак без продуктов животного происхождения', image: '/dessert-vegan.jpg', tags: ['vegan'] }
    ],
    breakfast: [
      { id: 15, name: 'Омлет с зеленью', price: 280, description: 'Нежный омлет с укропом и сыром', image: '/breakfast-omelet.jpg', tags: ['classic'] },
      { id: 16, name: 'Бутерброд с лососем', price: 420, description: 'С красной икрой и рукколой на цельнозерновом хлебе', image: '/breakfast-salmon.jpg', tags: ['healthy'] }
    ],
    books: [
      { id: 20, name: 'Мастер и Маргарита', price: 550, description: 'М. Булгаков', image: '/books.jpg', tags: [] },
      { id: 21, name: 'Преступление и наказание', price: 600, description: 'Ф. Достоевский', image: '/books.jpg', tags: [] },
      { id: 22, name: '1984', price: 480, description: 'Дж. Оруэлл', image: '/books.jpg', tags: [] },
      { id: 23, name: 'Гарри Поттер (серия)', price: 2500, description: 'Дж. Роулинг - полная коллекция', image: '/books.jpg', tags: [] },
      { id: 24, name: 'Маленький принц', price: 420, description: 'А. де Сент-Экзюпери', image: '/books.jpg', tags: [] }
    ]
  };

  const categories = [
    { id: 'coffee', name: 'Кофе', icon: '☕' },
    { id: 'desserts', name: 'Десерты', icon: '🍰' },
    { id: 'breakfast', name: 'Завтраки', icon: '🍳' },
    { id: 'books', name: 'Книги', icon: '📚' }
  ];

  const filters = [
    { id: 'all', name: 'Все' },
    { id: 'classic', name: 'Классика' },
    { id: 'vegan', name: 'Веганское' },
    { id: 'lactose-free', name: 'Безлактозное' },
    { id: 'signature', name: 'Авторское' }
  ];

  const filteredItems = menuData[activeCategory].filter(item => {
    if (activeFilter === 'all') return true;
    return item.tags.includes(activeFilter);
  });

  return (
    <div className="menu">
      <div className="menu-header">
        <h1>Наше меню</h1>
        <p>Выберите категорию и насладитесь нашими предложениями</p>
      </div>

      {/* Категории */}
      <div className="categories">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => {
              setActiveCategory(category.id);
              setActiveFilter('all');
            }}
          >
            <span className="category-icon">{category.icon}</span>
            <span>{category.name}</span>
          </button>
        ))}
      </div>

      {/* Фильтры (не показываем для книг) */}
      {activeCategory !== 'books' && (
        <div className="filters">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.name}
            </button>
          ))}
        </div>
      )}

      {/* Меню items */}
      <div className="menu-items">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <div key={item.id} className="menu-item">
              <div className="item-image" style={{ backgroundImage: `url(${item.image})` }}></div>
              <div className="item-content">
                <h3>{item.name}</h3>
                <p className="item-description">{item.description}</p>
                <div className="item-footer">
                  <span className="item-price">{item.price}₽</span>
                  <button className="add-to-cart">В корзину</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-items">Нет позиций для выбранного фильтра</p>
        )}
      </div>
    </div>
  );
}

export default Menu;

