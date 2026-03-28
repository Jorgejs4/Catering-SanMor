import React from "react";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden pb-20">
      <img
        src="https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        className="absolute inset-0 w-full h-full object-cover"
        alt="Evento catering elegante SanMor"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent via-[#fafafa]/25 to-[#fafafa]" />

      <div className="relative z-10 flex items-center justify-center min-h-screen text-center text-white px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="font-bold serif mb-6 leading-tight">
            Catering <span className="text-accent">SanMor</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 opacity-90 max-w-2xl mx-auto">
            Experiencias gastronómicas únicas
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="#contacto"
              className="bg-accent text-white px-10 py-4 rounded-xl text-lg font-bold hover:scale-105 transition-all shadow-lg shadow-accent/30"
            >
              Solicitar presupuesto
            </a>
            <a
              href="#menu"
              className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-all"
            >
              Ver Menús
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
