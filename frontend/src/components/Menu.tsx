import React from 'react';

import Salmorejo from '../assets/hero-salmorejo.jpg';
import Tartar from '../assets/tartar-cuchara.jpg';
import Secreto from '../assets/iberico-plancha.jpg';
import TorrijaGold from '../assets/torrija-primer-plano.jpg';
import SalmonLomo from '../assets/salmon-detalle.jpg';
import FideuaSarten from '../assets/fideua-detalle.jpg';
import BaoCarne from '../assets/bao-detalle.jpg';
import TorrijaHelado from '../assets/torrija-helado-vistas.jpg';
import Croquetas from '../assets/croquetas-detalle.jpg';

const menuCategories = [
  {
    id: "menu-tradicion",
    title: "Menú Tradición",
    description: "La esencia de nuestra cocina servida en tres tiempos.",
    dishes: [
      { name: "Salmorejo cordobés con nieve de huevo y jamón ibérico", image: Salmorejo },
      { name: "Fideuá artesana de setas con alcachofas de temporada", image: FideuaSarten },
      { name: "Torrija caramelizada sobre tierra de galleta y frutos rojos", image: TorrijaGold }
    ]
  },
  {
    id: "menu-vanguardia",
    title: "Menú Vanguardia",
    description: "Técnica y pasión para una celebración exclusiva.",
    dishes: [
      { name: "Secreto de cerdo ibérico glaseado en su propio jugo", image: Secreto },
      { name: "Lomo de salmón noruego marinado con brotes frescos", image: SalmonLomo },
      { name: "Postre: Brioche infusionado con crema artesana de vainilla", image: TorrijaHelado }
    ]
  },
  {
    id: "menu-cocktail",
    title: "Selección Cocktail",
    description: "Bocados de autor para eventos dinámicos y elegantes.",
    dishes: [
      { name: "Tartar de salmón fresco en cucharita de degustación", image: Tartar },
      { name: "Bao al vapor relleno de carne melosa suavemente especiada", image: BaoCarne },
      { name: "Nuestras croquetas artesanas con velo de alioli suave", image: Croquetas }
    ]
  }
];

const Menu: React.FC = () => {
  return (
    <div className="menus-container">
      {menuCategories.map((cat) => (
        <section key={cat.id} id={cat.id} className="menu-category-section py-20">
          <div className="container">
            <div className="section-header text-center mb-12">
              <h2 className="section-title text-4xl mb-4">{cat.title}</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">{cat.description}</p>
            </div>
            
            <div className="menu-dishes-grid">
              {cat.dishes.map((dish, i) => (
                <div key={i} className="dish-card">
                  <div className="dish-image-wrapper">
                    <img src={dish.image} alt={dish.name} className="dish-image" />
                    <div className="dish-overlay">
                      <span className="dish-name">{dish.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <style>{`
        .menu-category-section:nth-child(even) { background-color: #f8f5f2; }
        .menu-dishes-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        .dish-card { border-radius: 15px; overflow: hidden; box-shadow: var(--shadow); position: relative; height: 350px; }
        .dish-image-wrapper { width: 100%; height: 100%; position: relative; }
        .dish-image { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
        .dish-card:hover .dish-image { transform: scale(1.1); }
        .dish-overlay { 
          position: absolute; 
          bottom: 0; 
          left: 0; 
          width: 100%; 
          padding: 2rem; 
          background: linear-gradient(transparent, rgba(0,0,0,0.8)); 
          color: white;
          text-align: center;
        }
        .dish-name { font-size: 1.25rem; font-weight: 600; font-family: var(--serif); }
        @media (max-width: 768px) {
          .menu-dishes-grid { grid-template-columns: 1fr; }
          .dish-card { height: 250px; }
        }
      `}</style>
    </div>
  );
};

export default Menu;
