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
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6">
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
            className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden relative shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-400 hover:text-primary transition-colors p-2 z-10"
            >
              <X size={32} />
            </button>

            <div className="p-10 md:p-16">
              <div className="flex items-center gap-2 mb-2">
                <Star className="text-accent fill-accent" size={16} />
                <Star className="text-accent fill-accent" size={16} />
                <Star className="text-accent fill-accent" size={16} />
              </div>
              <h3 className="text-4xl font-bold serif text-primary mb-2">Carta Signature</h3>
              <p className="text-gray-400 mb-10 italic">Una selección de nuestras creaciones más premiadas.</p>

              <div className="space-y-8">
                {dishes.map((dish, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-6 group"
                  >
                    <div className="w-24 h-24 flex-shrink-0 rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src={dish.img}
                        alt={dish.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-primary mb-1 serif">{dish.name}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{dish.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-gray-100 flex justify-between items-center">
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Experiencia Gastronómica SanMor</p>
                <button 
                  onClick={onClose}
                  className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform"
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
