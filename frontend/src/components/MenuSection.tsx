import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MenuModal from './MenuModal';

import Bao from '../assets/bao.jpg';
import Croquetas from '../assets/croquetas-gourmet.jpg';
import CroquetasSimple from '../assets/croquetas.jpg';
import Filo from '../assets/filo-presentacion-evento.jpg';
import Ensaladilla from '../assets/ensaladilla.jpg';
import Salmon from '../assets/principal-salmon-lomo.jpg';
import Secreto from '../assets/secreto-iberico.jpg';
import Torrija from '../assets/torrija-helado-plano-general.jpg';
import Tartar from '../assets/tartar-cuchara.jpg';
import Tostas from '../assets/tostas-ventresca-presentacion.jpg';
import Salmorejo from '../assets/salmorejo-atun.jpg';
import EntranteFrio from '../assets/entrante-frio-2026-04-24-16.43.06.jpg';
import HojaldreSalmon from '../assets/hojaldre-salmon.jpg';
import PopsSalmon from '../assets/pops_salmon.jpg';
import Merluza from '../assets/merluza.jpg';
import Pescado from '../assets/pescado-detalle-2026-04-24-16.41.59.jpg';
import Iberico from '../assets/iberico-plancha.jpg';
import SecretoPatatas from '../assets/secreto-patatas.jpg';
import ArrozNegro from '../assets/arroz_negro.jpg';
import PostreVariante from '../assets/postre-variante-2026-04-24-16.44.50.jpg';
import EventoSocial from '../assets/evento-social-2026-04-24-16.44.47-1.jpg';

export interface MenuDish {
  name: string;
  desc: string;
  img: string;
}

export interface MenuSectionGroup {
  title: string;
  note?: string;
  dishes: MenuDish[];
}

export interface MenuCategory {
  title: string;
  subtitle: string;
  priceLabel: string;
  img: string;
  desc: string;
  sections: MenuSectionGroup[];
}

const entrantesBase16: MenuDish[] = [
  { name: 'Petit Choux de Paté', desc: 'Aperitivo frío', img: CroquetasSimple },
  { name: 'Montadito de Pera', desc: 'Aperitivo frío', img: Tostas },
  { name: 'Palomitas de Salmón', desc: 'Aperitivo caliente', img: PopsSalmon },
  { name: 'Empanadilla de pera, nueces y gorgonzola', desc: 'Aperitivo caliente', img: Filo },
  { name: 'Cono de mousse de salmón', desc: 'Aperitivo frío', img: HojaldreSalmon },
  { name: 'Salmorejo de naranja con bacalao (vasito)', desc: 'Entrante frío', img: Salmorejo },
  { name: 'Escalivada en panecito', desc: 'Aperitivo frío', img: Tostas },
  { name: 'Croqueta de gamba', desc: 'Aperitivo caliente', img: Croquetas },
  { name: 'Pan bao de carrillada', desc: 'Aperitivo caliente', img: Bao },
  { name: 'Mini hamburguesa de picaña, queso de cabra y cebolla caramelizada', desc: 'Aperitivo caliente', img: Iberico },
  { name: 'Mini arepa reina pepiada', desc: 'Aperitivo frío', img: Bao },
  { name: 'Pollo cajún (bocado)', desc: 'Aperitivo caliente', img: Iberico },
  { name: 'Tartar de salmón ahumado y aguacate (cuchara)', desc: 'Aperitivo frío', img: Tartar },
  { name: 'Gazpacho de cereza (chupito)', desc: 'Entrante frío', img: EntranteFrio },
  { name: 'Ensaladilla de gamba', desc: 'Aperitivo frío', img: Ensaladilla },
  { name: 'Empanadilla de bacalao, cebolla y pasas', desc: 'Aperitivo caliente', img: Filo },
];

const entrantesExtra18: MenuDish[] = [
  { name: 'Pastela de pollo (porción)', desc: 'Entrante caliente', img: Filo },
  { name: 'Croquetas de puchero', desc: 'Aperitivo caliente', img: Croquetas },
];

const entrantes18: MenuDish[] = [...entrantesBase16, ...entrantesExtra18];

const principales: MenuDish[] = [
  { name: 'Bacalao con beurre blanc', desc: 'Principal', img: Pescado },
  { name: 'Merluza con beurre blanc', desc: 'Principal', img: Merluza },
  { name: 'Rodaballo con chips de manzana, hojaldre y cebolla caramelizada', desc: 'Principal', img: Salmon },
  { name: 'Carrillada con parmentier trufado', desc: 'Principal', img: SecretoPatatas },
  { name: 'Secreto ibérico a baja temperatura', desc: 'Principal', img: Secreto },
];

const postresOpcion1: MenuDish[] = [
  { name: 'Torrija de brioche con helado', desc: 'Postre', img: Torrija },
  { name: 'Tiramisú romano', desc: 'Postre', img: PostreVariante },
];

const postresOpcion2y3: MenuDish[] = [
  { name: 'Torrija de brioche con helado', desc: 'Postre', img: Torrija },
  { name: 'Tiramisú romano', desc: 'Postre', img: PostreVariante },
  { name: 'Piononos (2 uds)', desc: 'Postre', img: PostreVariante },
  { name: 'Tarta de galletas moderna', desc: 'Postre', img: PostreVariante },
];

const sorbete: MenuDish = {
  name: 'Sorbete de limón (intermedio)',
  desc: 'Intermedio',
  img: EntranteFrio,
};

const standsOpcion3: MenuDish[] = [
  { name: 'Paella mixta (stand, ración)', desc: 'Arroz / stand', img: ArrozNegro },
  { name: 'Arroz negro (stand, ración)', desc: 'Arroz / stand', img: ArrozNegro },
  { name: 'Paella de verduras (stand, ración)', desc: 'Arroz / stand', img: ArrozNegro },
  { name: 'Stand de quesos (ración 70 g)', desc: 'Stand', img: EventoSocial },
];

const menus: MenuCategory[] = [
  {
    title: 'Opción 1',
    subtitle: 'Menú de boda',
    priceLabel: '100 €',
    img: Secreto,
    desc: 'Boda 100 € · 10 entrantes a elegir entre 16. Incluye sorbete, postre a elegir y principal (pescado o carne). Precio fijo con IVA.',
    sections: [
      {
        title: 'Entrantes a elegir',
        note: '10 entrantes a elegir entre 16',
        dishes: entrantesBase16,
      },
      {
        title: 'Intermedio',
        dishes: [sorbete],
      },
      {
        title: 'Principal a elegir (pescado o carne)',
        dishes: principales,
      },
      {
        title: 'Postre a elegir por el invitado',
        dishes: postresOpcion1,
      },
    ],
  },
  {
    title: 'Opción 2',
    subtitle: 'Menú de boda',
    priceLabel: '120 €',
    img: Merluza,
    desc: 'Boda 120 € · 12 entrantes a elegir entre 18. Incluye sorbete, postre a elegir y principal (pescado o carne). Precio fijo con IVA.',
    sections: [
      {
        title: 'Entrantes a elegir',
        note: '12 entrantes a elegir entre 18',
        dishes: entrantes18,
      },
      {
        title: 'Intermedio',
        dishes: [sorbete],
      },
      {
        title: 'Principal a elegir (pescado o carne)',
        dishes: principales,
      },
      {
        title: 'Postre a elegir por el invitado',
        dishes: postresOpcion2y3,
      },
    ],
  },
  {
    title: 'Opción 3',
    subtitle: 'Menú de boda',
    priceLabel: '135 €',
    img: ArrozNegro,
    desc: 'Boda 135 € · 12 entrantes a elegir entre 18, más stand de paella y arroces y stand de quesos. Incluye sorbete, postre a elegir y principal (pescado o carne). Precio fijo con IVA.',
    sections: [
      {
        title: 'Entrantes a elegir',
        note: '12 entrantes a elegir entre 18',
        dishes: entrantes18,
      },
      {
        title: 'Intermedio',
        dishes: [sorbete],
      },
      {
        title: 'Principal a elegir (pescado o carne)',
        dishes: principales,
      },
      {
        title: 'Postre a elegir por el invitado',
        dishes: postresOpcion2y3,
      },
      {
        title: 'Stand de paella y arroces',
        dishes: standsOpcion3.slice(0, 3),
      },
      {
        title: 'Stand de quesos',
        dishes: [standsOpcion3[3]],
      },
    ],
  },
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
          <h2 className="text-5xl font-bold serif text-primary mb-4">Menús de Boda</h2>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-xl mx-auto mb-8">
            Tres opciones con precio cerrado e IVA incluido. El cliente elige entrantes, principal y postre según cada menú.
          </p>
          <button
            onClick={() => setSelectedMenu(menus[0])}
            className="bg-primary text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl shadow-primary/20"
          >
            Ver Opción 1 · 100 €
          </button>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-4 py-2 text-lg font-black serif text-primary shadow-lg">
                  {menu.priceLabel}
                </span>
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
  );
};

export default MenuSection;
