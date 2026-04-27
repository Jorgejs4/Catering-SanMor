import React from 'react';
import { Award, Users, Heart } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <section id="sobre-nosotros" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-container">
            <img 
              src="/src/assets/tostas-ventresca.jpg" 
              alt="Nuestro Equipo Cocinando" 
              className="about-image"
            />
          </div>
          
          <div className="about-content">
            <h2 className="section-title">Nuestra Pasión</h2>
            <p className="about-text">
              <strong>Catering SanMor</strong> nace de un profundo amor por la gastronomía y el deseo de crear momentos inolvidables. 
              Nuestra propuesta surge con la frescura de quien cuida cada detalle con mimo artesano, 
              enfocándonos en que cada evento sea verdaderamente único.
            </p>
            <p className="about-text">
              Combinamos técnicas contemporáneas con el respeto absoluto por el producto local y de temporada. 
              No solo servimos comida; ponemos todo nuestro corazón en crear atmósferas y recuerdos que perduren en el tiempo.
            </p>
            
            <div className="values-grid">
              <div className="value-item">
                <Heart className="value-icon" />
                <h3>Pasión</h3>
                <p>Amamos lo que hacemos y se nota en cada detalle.</p>
              </div>
              <div className="value-item">
                <Award className="value-icon" />
                <h3>Calidad</h3>
                <p>Solo seleccionamos los mejores ingredientes.</p>
              </div>
              <div className="value-item">
                <Users className="value-icon" />
                <h3>Cercanía</h3>
                <p>Te acompañamos en todo el proceso creativo.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-section { background: linear-gradient(180deg, #fafafa 0%, #ffffff 18%, #ffffff 100%); overflow: hidden; padding: 8rem 0 6rem; }
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; }
        .about-image-container { position: relative; }
        .about-image { width: 100%; border-radius: 20px; box-shadow: var(--shadow); }
        .about-text { margin-bottom: 1.5rem; color: #555; font-size: 1.1rem; }
        .values-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 3rem; }
        .value-item { text-align: center; }
        .value-icon { color: var(--accent); margin-bottom: 1rem; width: 40px; height: 40px; }
        .value-item h3 { font-size: 1rem; margin-bottom: 0.5rem; }
        .value-item p { font-size: 0.8rem; color: #777; }
        @media (max-width: 968px) {
          .about-grid { grid-template-columns: 1fr; gap: 3rem; }
          .about-image-container { max-width: 500px; margin: 0 auto; padding-inline: 0.4rem; }
        }
        @media (max-width: 640px) {
          .about-section { padding: 6.5rem 0 5.5rem; }
          .about-content { padding-inline: 0.4rem; }
          .about-image-container { padding-inline: 0.4rem; }
          .about-text { font-size: 1rem; line-height: 1.8; }
          .values-grid { grid-template-columns: 1fr; gap: 1.25rem; }
          .value-item {
            border: 1px solid rgba(212, 163, 115, 0.16);
            border-radius: 1.25rem;
            padding: 1.25rem 1rem;
            background: #fffaf5;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutUs;
