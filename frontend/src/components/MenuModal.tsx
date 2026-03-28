import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star } from "lucide-react";

const dishes = [
  {
    name: "Tartar de Atún Rojo Almadraba",
    desc: "Con aguacate, esferificaciones de soja y crujiente de alga nori.",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Solomillo de Ternera Madurada",
    desc: "Acompañado de reducción de vino tinto Ribera y parmentier de trufa negra.",
    img: "https://images.unsplash.com/photo-1558039049-d13456070242?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Vieiras al Grill con Espuma de Cítricos",
    desc: "Sobre cama de espárragos trigueros y perlas de lima.",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Coulant de Pistacho Siciliano",
    desc: "Con helado artesano de vainilla Bourbon y frutos rojos silvestres.",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  }
];

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MenuModal: React.FC<MenuModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] overflow-y-auto px-4 py-6 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative my-8 w-full max-w-2xl overflow-hidden rounded-[2rem] bg-white shadow-2xl sm:my-10 sm:rounded-[2.5rem]"
          >
            <button 
              onClick={onClose}
              className="absolute right-4 top-4 z-20 rounded-full bg-white/90 p-2 text-gray-400 shadow-lg backdrop-blur-sm transition-colors hover:text-primary sm:right-6 sm:top-6"
            >
              <X size={32} />
            </button>

            <div className="max-h-[calc(100vh-4rem)] overflow-y-auto px-5 pb-6 pt-16 sm:max-h-[calc(100vh-5rem)] sm:px-10 sm:pb-10 sm:pt-14 md:px-16 md:pb-12 md:pt-16">
              <div className="flex items-center gap-2 mb-2">
                <Star className="text-accent fill-accent" size={16} />
                <Star className="text-accent fill-accent" size={16} />
                <Star className="text-accent fill-accent" size={16} />
              </div>
              <h3 className="mb-2 text-3xl font-bold serif text-primary sm:text-4xl">Carta Signature</h3>
              <p className="mb-8 italic text-gray-400 sm:mb-10">Una selección de nuestras creaciones más premiadas.</p>

              <div className="space-y-5 sm:space-y-8">
                {dishes.map((dish, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group flex items-start gap-4 rounded-[1.75rem] border border-[#f1e5d7] bg-[#fffaf5] p-4 sm:gap-6 sm:bg-transparent sm:p-0"
                  >
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl shadow-lg sm:h-24 sm:w-24">
                      <img
                        src={dish.img}
                        alt={dish.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="mb-1 text-lg font-bold serif text-primary sm:text-xl">{dish.name}</h4>
                      <p className="text-sm leading-relaxed text-gray-500">{dish.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-4 border-t border-gray-100 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:pt-8">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Experiencia Gastronómica SanMor</p>
                <button 
                  onClick={onClose}
                  className="w-full rounded-xl bg-primary px-8 py-3 font-bold text-white transition-transform hover:scale-105 sm:w-auto"
                >
                  Cerrar Carta
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MenuModal;
