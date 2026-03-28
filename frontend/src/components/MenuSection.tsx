import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MenuModal from './MenuModal';

const menus = [
  {
    title: "Bodas",
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Experiencias gastronómicas exclusivas para el día más especial de vuestras vidas."
  },
  {
    title: "Eventos Empresa",
    img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Catering corporativo elegante diseñado para reflejar la profesionalidad de tu marca."
  },
  {
    title: "Cocktail",
    img: "https://images.unsplash.com/photo-1541529086526-db283c563270?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Aperitivos gourmet y finger food elaborados con técnicas de vanguardia."
  },
  {
    title: "Celebraciones privadas",
    img: "https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Menús personalizados que se adaptan a la intimidad y estilo de cada ocasión."
  }
]

const MenuSection: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="menu" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold serif text-primary mb-4">Nuestros Menús</h2>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-xl mx-auto mb-8">
            Diseñamos propuestas a medida que combinan tradición y vanguardia en cada bocado.
          </p>
          <button 
            onClick={() => setModalOpen(true)}
            className="bg-primary text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl shadow-primary/20"
          >
            Ver Carta Signature
          </button>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menus.map((menu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src={menu.img}
                  alt={menu.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 text-primary group-hover:text-accent transition-colors serif">
                  {menu.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {menu.desc}
                </p>
                <div className="mt-6 flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest cursor-pointer group/btn" onClick={() => setModalOpen(true)}>
                  Solicitar Dossier <span className="group-hover/btn:translate-x-2 transition-transform">&rarr;</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <MenuModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  )
}

export default MenuSection;
