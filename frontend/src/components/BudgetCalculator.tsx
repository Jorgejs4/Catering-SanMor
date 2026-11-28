import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, Calendar } from "lucide-react";

const BudgetCalculator: React.FC = () => {
  const [guests, setGuests] = useState(50);
  const [type, setType] = useState<"boda" | "empresa" | "cocktail" | "privado">("boda");

  const prices = {
    boda: 100,
    empresa: 55,
    cocktail: 45,
    privado: 65
  };

  const total = guests * prices[type];

  return (
    <section id="presupuesto" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold serif text-primary mb-4">Calcula tu Presupuesto</h2>
          <p className="text-gray-500 text-lg italic">Obtén una estimación instantánea para tu evento exclusivo.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-16 border border-gray-100 relative overflow-hidden"
        >
          <div className="grid md:grid-cols-2 gap-12 relative z-10">
            <div className="space-y-8">
              <div>
                <label className="flex items-center gap-2 mb-4 font-bold text-primary uppercase tracking-widest text-sm">
                  <Calendar size={18} className="text-accent" /> Tipo de evento
                </label>
                <select
                  className="w-full bg-gray-50 border-2 border-gray-100 p-4 rounded-2xl focus:border-accent outline-none transition-all font-medium text-lg"
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                >
                  <option value="boda">Boda Real</option>
                  <option value="empresa">Evento Corporativo</option>
                  <option value="cocktail">Cocktail & Gala</option>
                  <option value="privado">Celebración Privada</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 mb-4 font-bold text-primary uppercase tracking-widest text-sm">
                  <Users size={18} className="text-accent" /> Número de invitados
                </label>
                <input
                  type="range"
                  min="20"
                  max="500"
                  step="25"
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                  className="w-full h-3 bg-gray-100 rounded-full appearance-none cursor-pointer accent-accent"
                />
                <div className="mt-5 rounded-[1.5rem] bg-[#faf6f0] px-4 py-4 sm:px-5">
                  <div className="flex items-center justify-between text-sm font-bold text-gray-400">
                    <span>20</span>
                    <span>500</span>
                  </div>
                  <div className="mt-3 flex flex-col gap-1 text-center sm:flex-row sm:items-end sm:justify-center sm:gap-2">
                    <span className="text-3xl font-black text-primary serif sm:text-4xl">{guests}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-gray-400 sm:pb-1">comensales</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center items-center bg-primary/5 rounded-[2rem] p-8 border-2 border-dashed border-primary/10">
              <p className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-2">Inversión Estimada</p>
              <div className="text-6xl font-black text-primary serif flex items-start">
                <span className="text-2xl mt-2 mr-1">€</span>
                <span className="break-all text-center leading-none text-5xl sm:text-6xl">{total.toLocaleString()}</span>
              </div>
              <p className="mt-6 text-sm text-gray-400 text-center italic">
                * Este es un presupuesto orientativo sujeto a personalización del menú y servicios adicionales.
              </p>
              <a href="#contacto" className="mt-8 bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                Reservar Fecha
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BudgetCalculator;
