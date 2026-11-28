import React from "react";
import { motion } from "framer-motion";

import BaoCarrillada from '../assets/menu/bao-carrillada.jpg';
import Torrija from '../assets/menu/torrija.jpg';
import ConoMousse from '../assets/menu/cono-mousse-salmon.jpg';
import Croquetas from '../assets/menu/croquetas.jpg';
import SalmonVerduras from '../assets/menu/salmon-verduras.jpg';
import Fideua from '../assets/menu/fideua.jpg';
import Ensaladilla from '../assets/menu/ensaladilla.jpg';
import Escalivada from '../assets/menu/escalivada.jpg';
import TartarCuchara from '../assets/menu/tartar-cuchara.jpg';
import ArrozNegro from '../assets/menu/arroz-negro.jpg';
import Merluza from '../assets/menu/merluza.jpg';
import PetitChoux from '../assets/menu/petit-choux.jpg';

const images = [
  { src: BaoCarrillada, alt: 'Bao de carrillada SanMor' },
  { src: Torrija, alt: 'Torrija de brioche con helado' },
  { src: ConoMousse, alt: 'Conos de mousse de salmón' },
  { src: Croquetas, alt: 'Croquetas gourmet' },
  { src: SalmonVerduras, alt: 'Salmón con verduras' },
  { src: Fideua, alt: 'Fideuá de setas' },
  { src: Ensaladilla, alt: 'Ensaladilla de gamba' },
  { src: Escalivada, alt: 'Escalivada en panecito' },
  { src: TartarCuchara, alt: 'Tartar en cuchara' },
  { src: ArrozNegro, alt: 'Arroz negro' },
  { src: Merluza, alt: 'Merluza' },
  { src: PetitChoux, alt: 'Petit choux de paté' },
];

const EventGallery: React.FC = () => {
  return (
    <section id="galeria" className="gallery-section">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold serif text-primary mb-4">Eventos Recientes</h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </motion.div>

        <div className="gallery-grid">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="gallery-item"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="gallery-img"
              />
              <div className="gallery-hover-overlay">
                <span className="text-white font-bold tracking-widest uppercase text-sm">Ver Detalles</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .gallery-section { padding: 8rem 0; background: white; }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 1.5rem;
        }
        .gallery-item {
          position: relative;
          height: 300px;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          cursor: pointer;
        }
        .gallery-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        .gallery-item:hover .gallery-img {
          transform: scale(1.1);
        }
        .gallery-hover-overlay {
          position: absolute;
          inset: 0;
          background: rgba(92, 64, 51, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .gallery-item:hover .gallery-hover-overlay {
          opacity: 1;
        }
        @media (max-width: 640px) {
          .gallery-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default EventGallery;
