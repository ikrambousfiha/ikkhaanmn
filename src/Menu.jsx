import './styles/Menu.css';
import { useState, useEffect } from 'react';
import { categories, categoryIcons, familyImages, familyIcons } from './config/MenuCategories';
import { boissonsData, petitDejeunerBrunchData, gouterData, sucresData, dejeunerDinerData } from './config/MenuData';

// Import additional menu data from pages for complete functionality
// Note: dejeunerDinerData and other large datasets should be moved to config/MenuData.js

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('boissons');
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Effet pour détecter le scroll et afficher/masquer le bouton
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      // Afficher le bouton dès que l'utilisateur scrolle vers le bas (300px)
      setShowScrollButton(scrollTop > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fonction pour rendre les boissons avec design famille
  const renderDrinksMenuItems = (data) => {
    const scrollToFamily = (familyKey) => {
      const element = document.getElementById(`family-${familyKey}`);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    return (
      <div className="boissons-container">
        {/* Navigation rapide des familles */}
        <div className="family-navigation">
          <h3 className="family-nav-title">Navigation Rapide</h3>
          <div className="family-nav-grid">
            {Object.entries(data).map(([key, category]) => (
              <button
                key={key}
                className="family-nav-btn"
                onClick={() => scrollToFamily(key)}
                title={category.title}
              >
                <img 
                  src={familyIcons[key]} 
                  alt={category.title}
                  className="family-nav-icon"
                />
                <span>{category.title}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="boissons-list">
          {Object.entries(data).map(([key, category]) => (
            <li key={key} id={`family-${key}`} className="drink-family">
              {/* Header de la famille avec image */}
              <div className="family-header">
                <div className="family-content">
                  <h2 className="family-title">{category.title}</h2>
                  <p className="family-subtitle">
                    {category.items.length} boisson{category.items.length > 1 ? 's' : ''} disponible{category.items.length > 1 ? 's' : ''}
                  </p>
                </div>
                <img 
                  src={familyImages[key]} 
                  alt={category.title}
                  className="family-bg-image"
                />
              </div>
              
              {/* Menu des boissons de la famille */}
              <div className="family-menu">
                <div className="family-items-grid">
                  {category.items.map((item, index) => (
                    <div key={index} className="family-item">
                      {item.isNew && <div className="new-badge">NEW</div>}
                      <div className="family-item-name">{item.name}</div>
                      <div className="family-item-price">{item.price}</div>
                      <div className="family-item-description">{item.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  // Fonction pour rendre le menu Petit-déjeuner & Brunch avec sous-catégories
  const renderPetitDejeunerBrunchMenu = (data) => {
    const scrollToFamily = (familyKey) => {
      const element = document.getElementById(`family-${familyKey}`);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    return (
      <div className="boissons-container">
        {/* Navigation rapide */}
        <div className="boissons-navigation petit-dejeuner-brunch">
          <div className="boissons-families">
            {Object.entries(data).map(([key, family]) => (
              <button
                key={key}
                className="boissons-family-btn"
                onClick={() => scrollToFamily(key)}
              >
                <div className="family-icon">
                  <img src={familyIcons[key]} alt={family.title} />
                </div>
                <span className="family-name">
                  {key === 'brunchs' ? 'Brunchs' : 
                   key === 'menuEnfant' ? 'Menu Enfant' : 
                   family.title.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Contenu des familles */}
        {Object.entries(data).map(([key, family]) => (
          <div key={key} id={`family-${key}`} className="boissons-category">
            <h3 className="boissons-category-title">{family.title}</h3>
            {family.subtitle && <p className="boissons-category-subtitle">{family.subtitle}</p>}
            <ul className="boissons-list">
              {family.items.map((item, index) => (
                <li key={index} className="boissons-item">
                  {item.isNew && <div className="new-badge">NEW</div>}
                  <div className="item-main">
                    {item.image && (
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    )}
                    <div className="item-content">
                      <div className="item-content-main">
                        <div className="item-name">{item.name}</div>
                        {item.components && <div className="item-components">{item.components}</div>}
                        <div className="item-description">{item.description}</div>
                      </div>
                      <div className="item-price">{item.price}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  };

  // Fonction pour rendre le menu Goûter
  const renderGouterMenu = (data) => {
    return (
      <div className="boissons-container">
        <ul className="boissons-list">
          {Object.entries(data).map(([key, category]) => (
            <li key={key} id={`family-${key}`} className="drink-family">
              {/* Header de la famille */}
              <div className="family-header">
                <div className="family-content">
                  <h2 className="family-title">{category.title}</h2>
                  {category.subtitle && (
                    <p className="family-subtitle">{category.subtitle}</p>
                  )}
                  <p className="family-subtitle">
                    {category.items.length} formule{category.items.length > 1 ? 's' : ''} disponible{category.items.length > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              
              {/* Menu des formules */}
              <div className="family-menu">
                <div className="family-items-grid">
                  {category.items.map((item, index) => (
                    <div key={index} className="family-item">
                      <div className="family-item-name">{item.name}</div>
                      <div className="family-item-price">{item.price}</div>
                      <div className="family-item-description">{item.components}</div>
                    </div>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  // Fonction pour rendre le menu Déjeuner & Dîner
  const renderDejeunerDinerMenu = (data) => {
    const scrollToFamily = (familyKey) => {
      const element = document.getElementById(`family-${familyKey}`);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    return (
      <div className="boissons-container">
        {/* Navigation rapide des familles */}
        <div className="boissons-navigation">
          <div className="boissons-families">
            {Object.entries(data).map(([key, family]) => (
              <button
                key={key}
                className="boissons-family-btn"
                onClick={() => scrollToFamily(key)}
              >
                <div className="family-icon">
                  <img src={familyIcons[key]} alt={family.title} />
                </div>
                <span className="family-name">{family.title.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="boissons-list">
          {Object.entries(data).map(([key, category]) => (
            <li key={key} id={`family-${key}`} className="drink-family">
              {/* Header de la famille */}
              <div className="family-header">
                <div className="family-content">
                  <h2 className="family-title">{category.title}</h2>
                  <p className="family-subtitle">
                    {category.items.length} plat{category.items.length > 1 ? 's' : ''} disponible{category.items.length > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              
              {/* Menu des plats */}
              <div className="family-menu">
                <div className="family-items-grid">
                  {category.items.map((item, index) => (
                    <div key={index} className="family-item">
                      {item.isNew && <div className="new-badge">NEW</div>}
                      <div className="family-item-name">{item.name}</div>
                      <div className="family-item-price">{item.price}</div>
                      <div className="family-item-description">{item.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  // Fonction pour rendre le menu Sucrés avec navigation rapide
  const renderSucresMenu = (data) => {
    const scrollToFamily = (familyKey) => {
      const element = document.getElementById(`family-${familyKey}`);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    return (
      <div className="boissons-container">
        {/* Navigation rapide */}
        <div className="boissons-navigation">
          <div className="boissons-families">
            {Object.entries(data).map(([key, family]) => (
              <button
                key={key}
                className="boissons-family-btn"
                onClick={() => scrollToFamily(key)}
              >
                <div className="family-icon">
                  <img src={familyIcons[key]} alt={family.title} />
                </div>
                <span className="family-name">
                  {key === 'bubbleWaffle' ? 'Cône Bubble' : 
                   key === 'crepes' ? 'Crêpes' : 
                   key === 'pancakes' ? 'Pancakes' : 
                   key === 'puffPastry' ? 'Pâte Feuilletée' : 
                   key === 'toShare' ? 'À Partager' : 
                   key === 'sticks' ? 'Sticks' : 
                   key === 'brookie' ? 'Brookie' : 
                   key === 'cups' ? 'Coupes' : 
                   key === 'cakes' ? 'Gâteaux' : 
                   family.title.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Contenu des familles */}
        {Object.entries(data).map(([key, family]) => (
          <div key={key} id={`family-${key}`} className="boissons-category">
            <h3 className="boissons-category-title">{family.title}</h3>
            {family.subtitle && <p className="boissons-category-subtitle">{family.subtitle}</p>}
            <ul className="boissons-list">
              {family.items.map((item, index) => (
                <li key={index} className="boissons-item">
                  {item.isNew && <div className="new-badge">NEW</div>}
                  <div className="item-main">
                    {item.image && (
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    )}
                    <div className="item-content">
                      <div className="item-content-main">
                        <div className="item-name">{item.name}</div>
                        {item.components && <div className="item-components">{item.components}</div>}
                        <div className="item-description">{item.description}</div>
                      </div>
                      <div className="item-price">{item.price}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="page-content">
      <div className="menu-header">
        <div className="menu-brand">La Madeleine</div>
        <h1 className="menu-title">Menu</h1>
      </div>
      
      <div className="menu-categories-bar sticky-navigation">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`menu-category-btn${selectedCategory === cat.key ? ' selected' : ''}`}
            onClick={() => setSelectedCategory(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Navigation rapide sticky pour les catégories */}
      {selectedCategory === 'boissons' && (
        <div className="sticky-family-navigation">
          <div className="sticky-family-nav-content">
            <h4 className="sticky-family-nav-title">Navigation Rapide</h4>
            <div className="sticky-family-nav-grid">
              {Object.entries(boissonsData).map(([key, category]) => (
                <button
                  key={key}
                  className="sticky-family-nav-btn"
                  onClick={() => {
                    const element = document.getElementById(`family-${key}`);
                    if (element) {
                      element.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                  }}
                  title={category.title}
                >
                  <img 
                    src={familyIcons[key]} 
                    alt={category.title}
                    className="sticky-family-nav-icon"
                  />
                  <span>{category.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedCategory === 'petit-dejeuner-brunch' && (
        <div className="sticky-family-navigation">
          <div className="sticky-family-nav-content">
            <h4 className="sticky-family-nav-title">Navigation Rapide</h4>
            <div className="sticky-family-nav-grid">
              {Object.entries(petitDejeunerBrunchData).map(([key, category]) => (
                <button
                  key={key}
                  className="sticky-family-nav-btn"
                  onClick={() => {
                    const element = document.getElementById(`family-${key}`);
                    if (element) {
                      element.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                  }}
                  title={category.title}
                >
                  <img 
                    src={familyIcons[key]} 
                    alt={category.title}
                    className="sticky-family-nav-icon"
                  />
                  <span>{category.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedCategory === 'gouter' && (
        <div className="sticky-family-navigation">
          <div className="sticky-family-nav-content">
            <h4 className="sticky-family-nav-title">Navigation Rapide</h4>
            <div className="sticky-family-nav-grid">
              {Object.entries(gouterData).map(([key, category]) => (
                <button
                  key={key}
                  className="sticky-family-nav-btn"
                  onClick={() => {
                    const element = document.getElementById(`family-${key}`);
                    if (element) {
                      element.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                  }}
                  title={category.title}
                >
                  <img 
                    src={familyIcons[key]} 
                    alt={category.title}
                    className="sticky-family-nav-icon"
                  />
                  <span>{category.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedCategory === 'sucres' && (
        <div className="sticky-family-navigation">
          <div className="sticky-family-nav-content">
            <h4 className="sticky-family-nav-title">Navigation Rapide</h4>
            <div className="sticky-family-nav-grid">
              {Object.entries(sucresData).map(([key, category]) => (
                <button
                  key={key}
                  className="sticky-family-nav-btn"
                  onClick={() => {
                    const element = document.getElementById(`family-${key}`);
                    if (element) {
                      element.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                  }}
                  title={category.title}
                >
                  <img 
                    src={familyIcons[key]} 
                    alt={category.title}
                    className="sticky-family-nav-icon"
                  />
                  <span>{category.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      
      <div className="menu-category-content">
        {selectedCategory === 'boissons' && renderDrinksMenuItems(boissonsData)}
        {selectedCategory === 'petit-dejeuner-brunch' && renderPetitDejeunerBrunchMenu(petitDejeunerBrunchData)}
        {selectedCategory === 'dejeuner-diner' && renderDejeunerDinerMenu(dejeunerDinerData)}
        {selectedCategory === 'gouter' && renderGouterMenu(gouterData)}
        {selectedCategory === 'sucres' && renderSucresMenu(sucresData)}
      </div>
      
      {/* Bouton de retour vers le haut */}
      {showScrollButton && (
        <button 
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
            color: 'white',
            border: '3px solid #fff',
            cursor: 'pointer',
            boxShadow: '0 8px 25px rgba(139, 69, 19, 0.4)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'all 0.3s ease',
            opacity: '0.9'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'linear-gradient(135deg, #A0522D 0%, #CD853F 100%)';
            e.target.style.transform = 'translateY(-3px) scale(1.05)';
            e.target.style.boxShadow = '0 12px 35px rgba(139, 69, 19, 0.6)';
            e.target.style.opacity = '1';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)';
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = '0 8px 25px rgba(139, 69, 19, 0.4)';
            e.target.style.opacity = '0.9';
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 19V5M5 12L12 5L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}
    </div>
  );
}

export default Menu;
