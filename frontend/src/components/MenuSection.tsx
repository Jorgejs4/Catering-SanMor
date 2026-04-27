import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MenuModal from './MenuModal';

import Bao from '../assets/bao-buns-presentacion.jpg';
import Croquetas from '../assets/croquetas-gourmet.jpg';
import Filo from '../assets/filo-presentacion-evento.jpg';
import Ensaladilla from '../assets/ensaladilla-cuchara-presentacion.jpg';
import Fideua from '../assets/fideua-setas-presentacion.jpg';
import Salmon from '../assets/principal-salmon-lomo.jpg';
import Secreto from '../assets/secreto-iberico.jpg';
import Torrija from '../assets/torrija-helado-plano-general.jpg';
import Tartar from '../assets/tartar-cuchara.jpg';
import Tostas from '../assets/tostas-ventresca-presentacion.jpg';

export interface MenuDish {
  name: string;
  desc: string;
  img: string;
}

export interface MenuCategory {
  title: string;
  subtitle: string;
  img: string;
  desc: string;
  dishes: MenuDish[];
}

const menus: MenuCategory[] = [
  {
    title: "Gourmet Tradicional",
    subtitle: "Sabor de siempre",
    img: Secreto,
    desc: "Una selección que rinde homenaje a la cocina tradicional con materias primas de primera calidad.",
    dishes: [
      {
        name: "Croquetas Gourmet de Jamón Ibérico",
        desc: "Crujientes por fuera y extremadamente cremosas por dentro, elaboradas con leche de caserío.",
        img: Croquetas
      },
      {
        name: "Cucharitas de Ensaladilla Rusa SanMor",
        desc: "Nuestra versión clásica con ventresca de atún y un toque secreto de la casa.",
        img: Ensaladilla
      },
      {
        name: "Secreto Ibérico a la Plancha",
        desc: "Corte selecto de cerdo ibérico cocinado a la perfección, servido con guarnición de temporada.",
        img: Secreto
      },
      {
        name: "Torrija Caramelizada con Helado",
        desc: "Pan de brioche empapado en leche infusionada, caramelizado al momento con helado artesano.",
        img: Torrija
      }
    ]
  },
  {
    title: "Fusión Contemporánea",
    subtitle: "Vanguardia y sorpresa",
    img: Bao,
    desc: "Propuesta moderna que combina técnicas internacionales con el mejor producto local.",
    dishes: [
      {
        name: "Bao Buns de Carne al Vapor",
        desc: "Panecillos asiáticos ultra esponjosos rellenos de carne melosa y vegetales frescos.",
        img: Bao
      },
      {
        name: "Crujientes de Pasta Filo",
        desc: "Saquitos crujientes rellenos de una combinación equilibrada de sabores dulces y salados.",
        img: Filo
      },
      {
        name: "Fideuá de Setas Silvestres",
        desc: "Fideo fino tostado con un intenso fondo de setas de temporada y alioli de ajo negro.",
        img: Fideua
      },
      {
        name: "Torrija Caramelizada con Helado",
        desc: "El broche de oro perfecto: nuestra famosa torrija artesana.",
        img: Torrija
      }
    ]
  },
  {
    title: "Delicias del Mar",
    subtitle: "Frescura marina",
    img: Salmon,
    desc: "Un recorrido por los mejores sabores del mar con presentaciones elegantes y limpias.",
    dishes: [
      {
        name: "Tartar de Atún en Cuchara",
        desc: "Atún rojo de primera calidad marinado con cítricos y soja sobre base crujiente.",
        img: Tartar
      },
      {
        name: "Tosta de Ventresca Selecta",
        desc: "Finas lascas de ventresca sobre pan de cristal y base de tomate natural.",
        img: Tostas
      },
      {
        name: "Lomo de Salmón con Verduras Glaseadas",
        desc: "Salmón fresco en su punto exacto sobre cama de verduras de la huerta glaseadas.",
        img: Salmon
      },
      {
        name: "Torrija Caramelizada con Helado",
        desc: "Contraste dulce para finalizar una experiencia gastronómica equilibrada.",
        img: Torrija
      }
    ]
  },
  {
    title: "Cóctel Signature",
    subtitle: "Bocados de autor",
    img: Croquetas,
    desc: "Formatos pequeños diseñados para eventos dinámicos donde el sabor es el protagonista.",
    dishes: [
      {
        name: "Surtido de Entrantes SanMor",
        desc: "Selección de nuestras mejores piezas: croquetas, crujientes y cucharitas.",
        img: Croquetas
      },
      {
        name: "Mini Bao de Autor",
        desc: "Versión reducida de nuestro bao estrella, perfecto para comer en un bocado.",
        img: Bao
      },
      {
        name: "Degustación de Fideuá",
        desc: "Pequeñas raciones individuales de nuestra fideuá de setas estrella.",
        img: Fideua
      },
      {
        name: "Petit Fours de Torrija",
        desc: "Bocaditos dulces de torrija caramelizada para el final del evento.",
        img: Torrija
      }
    ]
  }
];

const MenuSection: React.FC = () => {
  const [selectedMenu, setSelectedMenu] = useState<MenuCategory | null>(null);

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
            onClick={() => setSelectedMenu(menus[0])}
            className="bg-primary text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl shadow-primary/20"
          >
            Ver Carta Signature
          </button>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menus.map((menu, i) => (
            <motion.div
              key={menu.title}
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
                <p className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.28em] text-accent">{menu.subtitle}</p>
                <h3 className="text-2xl font-bold mb-3 text-primary group-hover:text-accent transition-colors serif">
                  {menu.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {menu.desc}
                </p>
                <button
                  type="button"
                  className="mt-6 flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest cursor-pointer group/btn"
                  onClick={() => setSelectedMenu(menu)}
                >
                  Ver carta <span className="group-hover/btn:translate-x-2 transition-transform">&rarr;</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <MenuModal
        isOpen={Boolean(selectedMenu)}
        onClose={() => setSelectedMenu(null)}
        menu={selectedMenu}
      />
    </section>
  )
}

export default MenuSection;
