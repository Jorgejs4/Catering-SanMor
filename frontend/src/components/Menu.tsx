import React from 'react';

import SecretoIberico from '../assets/secreto-iberico.jpg';
import Torrija from '../assets/torrija-caramelizada.jpg';
import CrujientesFilo from '../assets/crujientes-filo.jpg';
import Croquetas from '../assets/croquetas-gourmet.jpg';
import Salmon from '../assets/salmon-verduras.jpg';
import Fideua from '../assets/fideua-setas.jpg';
import Ensaladilla from '../assets/cucharitas-ensaladilla.jpg';
import TostasVentresca from '../assets/tostas-ventresca.jpg';

const menuCategories = [
  {
    id: "menu-bodas",
    title: "Menú Celebraciones",
    description: "Platos principales diseñados para momentos memorables.",
    dishes: [
      { name: "Fideuá de setas del bosque y alcachofas", image: Fideua },
      { name: "Lomo de salmón con verduras de la huerta", image: Salmon }
    ]
  },
  {
    id: "menu-empresas",
    title: "Eventos & Empresa",
    description: "Propuestas elegantes y equilibradas para cualquier ocasión corporativa.",
    dishes: [
      { name: "Secreto ibérico con patatas panaderas al romero", image: SecretoIberico },
      { name: "Tostas de pimientos asados con ventresca de calidad", image: TostasVentresca }
    ]
  },
  {
    id: "menu-coctel",
    title: "Cóctel & Finger Food",
    description: "Nuestras especialidades en formato miniatura, llenas de sabor.",
    dishes: [
      { name: "Cucharitas de ensaladilla con crujiente de bacon", image: Ensaladilla },
      { name: "Croquetas gourmet artesanas", image: Croquetas },
      { name: "Crujientes de pasta filo rellenos", image: CrujientesFilo },
      { name: "Mini torrija caramelizada con helado", image: Torrija }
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
