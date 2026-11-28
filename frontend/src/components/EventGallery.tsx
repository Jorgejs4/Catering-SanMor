import React from "react";
import { motion } from "framer-motion";

/** One best photo per dish name from `assets/gallery/` (grouped by filename; excludes pescado_patatas). */
const galleryModules = import.meta.glob<{ default: string }>(
  "../assets/gallery/*.{jpg,jpeg,png,webp}",
  { eager: true }
);

function dishLabelFromPath(path: string): string {
  const file = path.split("/").pop() ?? path;
  const base = file.replace(/\.(jpe?g|png|webp)$/i, "");
  return base
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

const images = Object.entries(galleryModules)
  .map(([path, mod]) => ({
    src: mod.default,
    alt: dishLabelFromPath(path),
    key: path,
  }))
  .sort((a, b) => a.alt.localeCompare(b.alt, "es"));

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
          <p className="mt-4 text-gray-400 text-sm">
            {images.length} platos de nuestras elaboraciones
          </p>
        </motion.div>

        <div className="gallery-grid">
          {images.map((img, i) => (
            <motion.div
              key={img.key}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.6) }}
              className="gallery-item"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="gallery-img"
              />
              <div className="gallery-hover-overlay">
                <span className="text-white font-bold tracking-widest uppercase text-sm text-center px-4">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .gallery-section { padding: 8rem 0; background: white; }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .gallery-item {
          position: relative;
          height: 280px;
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
          background: rgba(92, 64, 51, 0.45);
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
