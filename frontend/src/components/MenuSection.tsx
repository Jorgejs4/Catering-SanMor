import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MenuModal from './MenuModal';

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
    title: "Bodas",
    subtitle: "Romance a mesa puesta",
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Experiencias gastronómicas exclusivas para el día más especial de vuestras vidas.",
    dishes: [
      {
        name: "Ostra templada con granizado de manzana verde",
        desc: "Apertura fresca y elegante para un cóctel de bienvenida de boda.",
        img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Meloso de ternera con crema trufada",
        desc: "Un principal refinado con cocción lenta y fondo intenso.",
        img: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Milhojas de patata y mantequilla noisette",
        desc: "Guarnición delicada con acabado crujiente y aroma tostado.",
        img: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Tarta nupcial de vainilla, frutos rojos y pistacho",
        desc: "Cierre dulce con textura ligera y presentación ceremonial.",
        img: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    title: "Eventos Empresa",
    subtitle: "Precisión y ritmo",
    img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Catering corporativo elegante diseñado para reflejar la profesionalidad de tu marca.",
    dishes: [
      {
        name: "Mini brioche de roast beef y mostaza antigua",
        desc: "Pase ágil para networking, firme en sabor y cómodo de servir.",
        img: "https://images.unsplash.com/photo-1550317138-10000687ad32?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Bowl templado de salmón, arroz negro y aguacate",
        desc: "Formato limpio y contemporáneo para pausas de negocio o lunch ejecutivo.",
        img: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Coffee break de especialidad con bollería artesana",
        desc: "Selección pensada para reuniones, jornadas y presentaciones de marca.",
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Tarta fina de chocolate 70% en porción individual",
        desc: "Postre sobrio y elegante, fácil de servir en eventos corporativos.",
        img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    title: "Cocktail",
    subtitle: "Pequeños bocados, gran impacto",
    img: "https://images.unsplash.com/photo-1541529086526-db283c563270?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Aperitivos gourmet y finger food elaborados con técnicas de vanguardia.",
    dishes: [
      {
        name: "Taco crujiente de langostino y mayonesa cítrica",
        desc: "Bocado vibrante pensado para servicio dinámico y elegante.",
        img: "https://images.unsplash.com/photo-1565299585323-38174c4a6471?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Croqueta líquida de jamón ibérico",
        desc: "Textura cremosa y sabor intenso, ideal para cócteles de pie.",
        img: "https://images.unsplash.com/photo-1635352723068-ffb400494443?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Bao de pato laqueado y pepino encurtido",
        desc: "Fusión cuidada con contraste fresco y acabado brillante.",
        img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Copa de cheesecake de lima y crumble especiado",
        desc: "Postre ligero de formato cómodo para circular entre invitados.",
        img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    title: "Celebraciones privadas",
    subtitle: "Calidez y detalle",
    img: "https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Menús personalizados que se adaptan a la intimidad y estilo de cada ocasión.",
    dishes: [
      {
        name: "Crema suave de calabaza asada con avellana",
        desc: "Entrada reconfortante con acabado delicado para reuniones íntimas.",
        img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Arroz meloso de setas y parmesano curado",
        desc: "Plato central cremoso y aromático para sobremesas largas.",
        img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Lomo de lubina con verduras glaseadas",
        desc: "Opción equilibrada y luminosa para celebraciones familiares.",
        img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Torrija caramelizada con helado de canela",
        desc: "Final clásico reinterpretado con una presentación cálida y elegante.",
        img: "https://images.unsplash.com/photo-1488477304112-4944851de03d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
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
