import React from 'react';

const menuCategories = [
  {
    id: "menu-bodas",
    title: "Menú Bodas",
    description: "Una propuesta gastronómica inolvidable para el día más especial.",
    dishes: [
      { name: "Cigala a la plancha con flor de sal", image: "https://images.unsplash.com/photo-1559742811-822873691df0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { name: "Sorbete de limón al cava con menta", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "menu-empresas",
    title: "Eventos de Empresa",
    description: "Profesionalidad y sabor para tus reuniones corporativas.",
    dishes: [
      { name: "Selección de canapés premium", image: "https://images.unsplash.com/photo-1541529086526-db283c563270?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { name: "Coffee break artesano", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
    ]
  },
  {
    id: "menu-coctel",
    title: "Cóctel & Finger Food",
    description: "Gastronomía en miniatura diseñada para sorprender.",
    dishes: [
      { name: "Mini hamburguesas gourmet", image: "https://images.unsplash.com/photo-1550317138-10000687ad32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
      { name: "Croquetas de jamón ibérico de bellota", image: "https://images.unsplash.com/photo-1635352723068-ffb400494443?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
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
