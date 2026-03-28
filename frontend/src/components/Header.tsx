import React, { useState, useEffect } from "react"
import { UtensilsCrossed, Menu, X } from "lucide-react"

interface HeaderProps {
  onAdminClick: () => void;
  onMobileMenuToggle?: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ onAdminClick, onMobileMenuToggle }) => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    onMobileMenuToggle?.(open);
    return () => {
      document.body.style.overflow = '';
      onMobileMenuToggle?.(false);
    };
  }, [open, onMobileMenuToggle]);

  const mainLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Nosotros', href: '#sobre-nosotros' },
    { name: 'Menús', href: '#menu' },
    { name: 'Eventos', href: '#galeria' },
    { name: 'Presupuesto', href: '#presupuesto' },
    { name: 'Reservas', href: '#reserva' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <>
    <header className={`fixed w-full z-[100] transition-all duration-300 ${isScrolled ? 'bg-white/95 shadow-md py-3' : 'bg-white/80 backdrop-blur py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        <div className="flex items-center gap-2 text-2xl font-bold text-primary serif cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <UtensilsCrossed className="text-accent" />
          Catering SanMor
        </div>

        <nav className="hidden md:flex items-center gap-8 font-semibold">
          <a href="#inicio" className="text-primary hover:text-accent transition-colors">Inicio</a>
          <a href="#sobre-nosotros" className="text-primary hover:text-accent transition-colors">Nosotros</a>
          <a href="#menu" className="text-primary hover:text-accent transition-colors">Menús</a>
          <a href="#galeria" className="text-primary hover:text-accent transition-colors">Eventos</a>
          <a href="#contacto" className="text-primary hover:text-accent transition-colors">Contacto</a>

          <button
            onClick={onAdminClick}
            className="bg-primary text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
          >
            Gestión
          </button>
        </nav>

        <button
          className="md:hidden inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/10 bg-white/90 text-primary shadow-lg shadow-primary/10 transition-transform duration-300 hover:scale-105"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
        >
          {open ? <X size={32}/> : <Menu size={32}/>}
        </button>
      </div>
    </header>
    <div
      className={`md:hidden fixed inset-0 z-[95] transition-all duration-300 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <button
        className={`absolute inset-0 bg-primary/30 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={closeMenu}
        aria-label="Cerrar menú"
      />

      <aside
        id="mobile-navigation"
        className={`absolute right-0 top-0 flex h-full w-[min(88vw,24rem)] flex-col bg-[#fffaf4] px-6 pb-6 pt-24 shadow-2xl transition-transform duration-500 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-accent">Navegación</p>
            <p className="serif text-3xl font-bold text-primary">Catering SanMor</p>
          </div>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/10 bg-white text-primary"
            onClick={closeMenu}
            aria-label="Cerrar menú"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-3 overflow-y-auto">
          {mainLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="rounded-2xl border border-primary/10 bg-white px-5 py-4 text-left text-lg font-semibold text-primary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
              onClick={closeMenu}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          onClick={() => { onAdminClick(); closeMenu(); }}
          className="mt-6 rounded-2xl bg-primary px-5 py-4 text-lg font-bold text-white shadow-xl shadow-primary/20"
        >
          Acceso Gestión
        </button>
      </aside>
    </div>
    </>
  )
}

export default Header
