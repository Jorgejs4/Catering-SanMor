import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star } from "lucide-react";
import type { MenuCategory } from "./MenuSection";

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  menu: MenuCategory | null;
}

const MenuModal: React.FC<MenuModalProps> = ({ isOpen, onClose, menu }) => {
  if (!menu) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center px-3 py-3 sm:px-6 sm:py-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            className="relative w-full max-w-3xl overflow-hidden rounded-[1.6rem] bg-white shadow-2xl sm:rounded-[2.5rem]"
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-20 rounded-full bg-white/92 p-2 text-gray-400 shadow-lg backdrop-blur-sm transition-colors hover:text-primary sm:right-6 sm:top-6"
            >
              <X size={28} />
            </button>

            <div className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto px-4 pb-4 pt-10 sm:max-h-[min(50rem,calc(100vh-4rem))] sm:px-10 sm:pb-10 sm:pt-12 md:px-14 md:pb-12 md:pt-14">
              <div className="mb-6 overflow-hidden rounded-[1.5rem] sm:mb-8 sm:rounded-[2rem]">
                <img
                  src={menu.img}
                  alt={menu.title}
                  className="h-40 w-full object-cover sm:h-56"
                />
              </div>

              <div className="mb-2 flex items-center gap-2">
                <Star className="fill-accent text-accent" size={16} />
                <Star className="fill-accent text-accent" size={16} />
                <Star className="fill-accent text-accent" size={16} />
              </div>
              <p className="mb-2 text-[0.72rem] font-bold uppercase tracking-[0.28em] text-accent">{menu.subtitle}</p>
              <div className="mb-2 flex flex-wrap items-end gap-3">
                <h3 className="text-3xl font-bold serif text-primary sm:text-4xl">{menu.title}</h3>
                <span className="pb-1 text-2xl font-black serif text-accent sm:text-3xl">{menu.priceLabel}</span>
              </div>
              <p className="mb-6 italic text-gray-400 sm:mb-8">{menu.desc}</p>

              <div className="space-y-8 sm:space-y-10">
                {menu.sections.map((section) => (
                  <div key={section.title}>
                    <div className="mb-4 border-b border-[#f1e5d7] pb-3">
                      <h4 className="text-lg font-bold serif text-primary sm:text-xl">{section.title}</h4>
                      {section.note ? (
                        <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-accent">{section.note}</p>
                      ) : null}
                    </div>
                    <div className="space-y-4 sm:space-y-5">
                      {section.dishes.map((dish, i) => (
                        <motion.div
                          key={`${section.title}-${dish.name}`}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: Math.min(i * 0.04, 0.4) }}
                          className="group flex items-start gap-4 rounded-[1.5rem] border border-[#f1e5d7] bg-[#fffaf5] p-4 sm:gap-5 sm:p-5"
                        >
                          <div className="h-[4.5rem] w-[4.5rem] flex-shrink-0 overflow-hidden rounded-2xl shadow-lg sm:h-24 sm:w-24">
                            <img
                              src={dish.img}
                              alt={dish.name}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>
                          <div className="min-w-0">
                            <h5 className="mb-1 text-lg font-bold serif text-primary sm:text-xl">{dish.name}</h5>
                            <p className="text-sm leading-relaxed text-gray-500 sm:text-[0.95rem]">{dish.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-gray-100 pt-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:pt-8">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Menú de boda SanMor · IVA incluido</p>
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
