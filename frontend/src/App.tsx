import React, { useState, useEffect, useRef } from 'react';
import { UtensilsCrossed, Lock, Trash2, Download, RefreshCw, MessageCircle, CalendarDays, Phone, Mail, Users, Sparkles, ClipboardList } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import EventGallery from './components/EventGallery';
import MenuSection from './components/MenuSection';
import BudgetCalculator from './components/BudgetCalculator';
import BookingCalendar from './components/BookingCalendar';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';

interface ContactRecord {
  id: number;
  name: string;
  phone: string;
  email?: string | null;
  message?: string | null;
  created_at: string;
  request_type?: string | null;
  event_type?: string | null;
  event_date?: string | null;
  guest_count?: number | null;
}

interface SectionLink {
  id: string;
  label: string;
  shortLabel: string;
}

interface FloatingOffset {
  x: number;
  y: number;
}

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'admin'>('home');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(localStorage.getItem('sanmor_admin_token'));
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [authError, setAuthError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [floatingOffset, setFloatingOffset] = useState<FloatingOffset>({ x: 0, y: 0 });
  const [isDraggingWhatsApp, setIsDraggingWhatsApp] = useState(false);
  const [, setActiveSection] = useState('inicio');
  const lastHistorySectionRef = useRef('inicio');
  const isHistoryNavigationRef = useRef(false);
  const dragStateRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    moved: false,
  });

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
  const sectionLinks: SectionLink[] = [
    { id: 'inicio', label: 'Inicio', shortLabel: 'Inicio' },
    { id: 'sobre-nosotros', label: 'Nosotros', shortLabel: 'Nosotros' },
    { id: 'galeria', label: 'Eventos', shortLabel: 'Eventos' },
    { id: 'menu', label: 'Menús', shortLabel: 'Menús' },
    { id: 'presupuesto', label: 'Presupuesto', shortLabel: 'Presu' },
    { id: 'reserva', label: 'Reservas', shortLabel: 'Reserva' },
    { id: 'faq', label: 'FAQ', shortLabel: 'FAQ' },
    { id: 'contacto', label: 'Contacto', shortLabel: 'Contacto' },
  ];

  useEffect(() => {
    if (token) {
      setIsAuthenticated(true);
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('sanmor_admin_token');
    setToken(null);
    setIsAuthenticated(false);
    setView('home');
    setPassword('');
    if (token) setAuthError('La sesión ha expirado');
  };

  const fetchContacts = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/contacts`, {
        headers: { 
          'Authorization': `Bearer ${token}` 
        }
      });
      if (response.status === 401) {
        handleLogout();
        return;
      }
      if (!response.ok) {
        throw new Error('Failed to fetch contacts');
      }
      const data: ContactRecord[] = await response.json();
      setContacts(data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteContact = async (id: number) => {
    if (!token || !window.confirm('¿Estás seguro de que quieres eliminar este contacto?')) return;
    try {
      const response = await fetch(`${API_URL}/api/contacts/${id}`, {
        method: 'DELETE',
        headers: { 
          'Authorization': `Bearer ${token}` 
        }
      });
      if (response.status === 401) {
        handleLogout();
        return;
      }
      if (!response.ok) {
        throw new Error('Failed to delete contact');
      }
      fetchContacts();
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  const downloadCSV = () => {
    const headers = ['Fecha', 'Tipo', 'Evento', 'Fecha evento', 'Invitados', 'Nombre', 'Teléfono', 'Email', 'Mensaje'];
    const csvContent = [
      headers.join(','),
      ...contacts.map(c => [
        new Date(c.created_at).toLocaleDateString(),
        `"${c.request_type || 'consulta'}"`,
        `"${c.event_type || '-'}"`,
        c.event_date || '-',
        c.guest_count || '-',
        `"${c.name}"`,
        c.phone,
        c.email || '-',
        `"${c.message || '-'}"`
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `leads_sanmor_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  useEffect(() => {
    if (isAuthenticated) fetchContacts();
  }, [isAuthenticated]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const dragState = dragStateRef.current;
      if (!dragState.active || dragState.pointerId !== event.pointerId) return;

      const nextX = dragState.originX + (event.clientX - dragState.startX);
      const nextY = dragState.originY + (event.clientY - dragState.startY);
      dragState.moved = true;
      setIsDraggingWhatsApp(true);
      setFloatingOffset({
        x: Math.max(-120, Math.min(120, nextX)),
        y: Math.max(-260, Math.min(220, nextY)),
      });
    };

    const stopDragging = (event: PointerEvent) => {
      const dragState = dragStateRef.current;
      if (dragState.pointerId !== event.pointerId) return;

      dragState.active = false;
      dragState.pointerId = -1;
      window.setTimeout(() => setIsDraggingWhatsApp(false), 80);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', stopDragging);
    window.addEventListener('pointercancel', stopDragging);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', stopDragging);
      window.removeEventListener('pointercancel', stopDragging);
    };
  }, []);

  useEffect(() => {
    if (view !== 'home') return;

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && sectionLinks.some((section) => section.id === initialHash)) {
      setActiveSection(initialHash);
      lastHistorySectionRef.current = initialHash;
      requestAnimationFrame(() => {
        document.getElementById(initialHash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          const nextSectionId = visibleEntries[0].target.id;
          setActiveSection(nextSectionId);

          if (isHistoryNavigationRef.current) {
            lastHistorySectionRef.current = nextSectionId;
            isHistoryNavigationRef.current = false;
            return;
          }

          if (lastHistorySectionRef.current !== nextSectionId) {
            window.history.pushState({ sectionId: nextSectionId }, '', `#${nextSectionId}`);
            lastHistorySectionRef.current = nextSectionId;
          }
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.2, 0.35, 0.55, 0.75],
      }
    );

    sectionLinks.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    if (view !== 'home') return;

    const syncSectionFromHistory = () => {
      const hashSection = window.location.hash.replace('#', '') || 'inicio';
      if (!sectionLinks.some((section) => section.id === hashSection)) return;

      isHistoryNavigationRef.current = true;
      lastHistorySectionRef.current = hashSection;
      setActiveSection(hashSection);
      document.getElementById(hashSection)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.addEventListener('popstate', syncSectionFromHistory);
    window.addEventListener('hashchange', syncSectionFromHistory);
    return () => {
      window.removeEventListener('popstate', syncSectionFromHistory);
      window.removeEventListener('hashchange', syncSectionFromHistory);
    };
  }, [view]);

  const handleAdminAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoginLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setAuthError('Contraseña incorrecta');
        return;
      }

      localStorage.setItem('sanmor_admin_token', data.token);
      setToken(data.token);
      setIsAuthenticated(true);
      setPassword('');
    } catch (error) {
      console.error('Error logging in:', error);
      setAuthError('No se pudo validar el acceso');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleWhatsAppPointerDown = (event: React.PointerEvent<HTMLAnchorElement>) => {
    dragStateRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: floatingOffset.x,
      originY: floatingOffset.y,
      moved: false,
    };
  };

  const handleWhatsAppClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (dragStateRef.current.moved) {
      event.preventDefault();
      dragStateRef.current.moved = false;
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }
  };

  const reservationCount = contacts.filter((contact) => contact.request_type === 'reserva').length;
  const quoteCount = contacts.filter((contact) => contact.request_type === 'presupuesto').length;
  const totalGuests = contacts.reduce((sum, contact) => sum + (Number(contact.guest_count) || 0), 0);

  if (view === 'admin') {
    return (
      <div className="admin-page bg-gray-50 min-h-screen font-sans">
        {!isAuthenticated ? (
          <div className="flex items-center justify-center min-h-screen px-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-12 rounded-[2.5rem] shadow-2xl max-w-md w-full text-center border border-gray-100"
            >
              <div className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-primary">
                <Lock size={48} />
              </div>
              <h1 className="serif text-4xl mb-4 text-primary font-bold">Acceso Privado</h1>
              <p className="mb-10 text-gray-400">Introduce la contraseña de gestión de SanMor.</p>
              <form onSubmit={handleAdminAccess}>
                <input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-5 border-2 border-gray-100 rounded-2xl mb-8 text-center text-2xl focus:border-accent transition-all outline-none"
                  autoFocus
                />
                <div className="flex flex-col gap-4">
                  <button type="submit" disabled={loginLoading} className="bg-primary text-white w-full py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform disabled:cursor-progress disabled:opacity-70">
                    {loginLoading ? 'Validando...' : 'Desbloquear Panel'}
                  </button>
                  <button type="button" onClick={() => setView('home')} className="text-gray-400 font-semibold hover:text-primary transition-colors py-2">Volver al sitio web</button>
                </div>
                {authError && <p className="mt-4 text-center font-semibold text-red-600">{authError}</p>}
              </form>
            </motion.div>
          </div>
        ) : (
          <div className="admin-panel py-16 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-10">
                <div>
                  <h1 className="text-6xl font-bold serif text-primary mb-3">Panel de Gestión</h1>
                  <p className="text-gray-400 text-xl">Revisa reservas, solicitudes de presupuesto y todos los datos enviados desde la web.</p>
                </div>
                <div className="flex flex-wrap gap-4 w-full lg:w-auto">
                  <button onClick={downloadCSV} className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all">
                    <Download size={20} /> Exportar CSV
                  </button>
                  <button onClick={fetchContacts} className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-secondary text-white px-8 py-4 rounded-2xl font-bold hover:shadow-lg transition-all">
                    <RefreshCw size={20} className={loading ? 'animate-spin' : ''} /> Actualizar
                  </button>
                  <button onClick={handleLogout} className="w-full lg:w-auto bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:shadow-lg transition-all">Cerrar Sesión</button>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4 mb-10">
                <div className="bg-white rounded-[1.75rem] border border-gray-100 shadow-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400">Solicitudes</span>
                    <ClipboardList className="text-primary" size={22} />
                  </div>
                  <p className="text-4xl font-black serif text-primary">{contacts.length}</p>
                  <p className="text-gray-500 mt-2">Total de formularios recibidos</p>
                </div>
                <div className="bg-white rounded-[1.75rem] border border-gray-100 shadow-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400">Reservas</span>
                    <CalendarDays className="text-accent" size={22} />
                  </div>
                  <p className="text-4xl font-black serif text-primary">{reservationCount}</p>
                  <p className="text-gray-500 mt-2">Con fecha de evento en seguimiento</p>
                </div>
                <div className="bg-white rounded-[1.75rem] border border-gray-100 shadow-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400">Presupuestos</span>
                    <Sparkles className="text-secondary" size={22} />
                  </div>
                  <p className="text-4xl font-black serif text-primary">{quoteCount}</p>
                  <p className="text-gray-500 mt-2">Leads orientados a propuesta comercial</p>
                </div>
                <div className="bg-white rounded-[1.75rem] border border-gray-100 shadow-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400">Invitados</span>
                    <Users className="text-primary" size={22} />
                  </div>
                  <p className="text-4xl font-black serif text-primary">{totalGuests}</p>
                  <p className="text-gray-500 mt-2">Suma estimada de asistentes</p>
                </div>
              </div>

              <div className="grid gap-6">
                <AnimatePresence>
                  {contacts.length > 0 ? contacts.map((contact) => (
                    <motion.article
                      key={contact.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -18 }}
                      className="bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden"
                    >
                      <div className="p-8 border-b border-gray-100 flex flex-col xl:flex-row xl:items-start justify-between gap-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="inline-flex items-center rounded-full bg-primary text-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">
                              {contact.request_type || 'consulta'}
                            </span>
                            <span className="inline-flex items-center rounded-full bg-accent/10 text-accent px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">
                              {contact.event_type || 'Evento sin clasificar'}
                            </span>
                            <span className="text-sm font-medium text-gray-400">
                              Recibido el {new Date(contact.created_at).toLocaleString('es-ES')}
                            </span>
                          </div>
                          <h2 className="text-4xl font-bold serif text-primary mb-2">{contact.name}</h2>
                          <p className="text-gray-500 text-lg">Toda la información del lead centralizada en una sola ficha.</p>
                        </div>
                        <button
                          onClick={() => deleteContact(contact.id)}
                          className="self-start xl:self-center p-4 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                          title="Eliminar contacto"
                        >
                          <Trash2 size={24} />
                        </button>
                      </div>

                      <div className="p-8 grid gap-5 lg:grid-cols-2 2xl:grid-cols-4">
                        <div className="rounded-[1.5rem] bg-gray-50 p-5 border border-gray-100">
                          <div className="flex items-center gap-3 text-primary mb-3">
                            <Phone size={18} />
                            <span className="font-bold uppercase tracking-[0.18em] text-xs">Contacto</span>
                          </div>
                          <p className="text-lg font-bold text-gray-800">{contact.phone}</p>
                          <p className="text-gray-500 mt-2 break-all">{contact.email || 'Sin email facilitado'}</p>
                        </div>

                        <div className="rounded-[1.5rem] bg-gray-50 p-5 border border-gray-100">
                          <div className="flex items-center gap-3 text-primary mb-3">
                            <CalendarDays size={18} />
                            <span className="font-bold uppercase tracking-[0.18em] text-xs">Reserva</span>
                          </div>
                          <p className="text-lg font-bold text-gray-800">{contact.event_date || 'Fecha no indicada'}</p>
                          <p className="text-gray-500 mt-2">{contact.guest_count ? `${contact.guest_count} invitados` : 'Sin número de invitados'}</p>
                        </div>

                        <div className="rounded-[1.5rem] bg-gray-50 p-5 border border-gray-100">
                          <div className="flex items-center gap-3 text-primary mb-3">
                            <Sparkles size={18} />
                            <span className="font-bold uppercase tracking-[0.18em] text-xs">Tipo</span>
                          </div>
                          <p className="text-lg font-bold text-gray-800 capitalize">{contact.request_type || 'consulta'}</p>
                          <p className="text-gray-500 mt-2">{contact.event_type || 'Evento pendiente de clasificar'}</p>
                        </div>

                        <div className="rounded-[1.5rem] bg-gray-50 p-5 border border-gray-100">
                          <div className="flex items-center gap-3 text-primary mb-3">
                            <Mail size={18} />
                            <span className="font-bold uppercase tracking-[0.18em] text-xs">Seguimiento</span>
                          </div>
                          <p className="text-lg font-bold text-gray-800">{contact.email ? 'Email disponible' : 'Seguimiento telefónico'}</p>
                          <p className="text-gray-500 mt-2">ID interno #{contact.id}</p>
                        </div>
                      </div>

                      <div className="px-8 pb-8">
                        <div className="rounded-[1.5rem] bg-[#fcfaf7] border border-[#efe2d3] p-6">
                          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3">Mensaje recibido</p>
                          <p className="text-gray-600 leading-relaxed text-lg italic">{contact.message || 'Sin mensaje adicional.'}</p>
                        </div>
                      </div>
                    </motion.article>
                  )) : (
                    <div className="bg-white rounded-[2rem] shadow-2xl border border-gray-100 p-20 text-center text-gray-400 text-xl serif italic">
                      Bandeja de entrada vacía.
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="app bg-[#fafafa]">
      <Header onAdminClick={() => setView('admin')} onMobileMenuToggle={setIsMobileMenuOpen} />
      <main>
        <Hero />
        <motion.div {...fadeInUp}><AboutUs /></motion.div>
        <motion.div {...fadeInUp}><EventGallery /></motion.div>
        <motion.div {...fadeInUp}><MenuSection /></motion.div>
        <motion.div {...fadeInUp}><BudgetCalculator /></motion.div>
        <motion.div {...fadeInUp}><BookingCalendar /></motion.div>
        <motion.div {...fadeInUp}><FAQ /></motion.div>
        <motion.div {...fadeInUp}><ContactForm /></motion.div>
      </main>
      
      {/* WhatsApp Flotante */}
      <a 
        href="https://wa.me/34744451377" 
        target="_blank" 
        rel="noopener noreferrer"
        onPointerDown={handleWhatsAppPointerDown}
        onClick={handleWhatsAppClick}
        className={`fixed right-5 bg-[#25D366] text-white p-5 rounded-full shadow-2xl transition-all duration-300 z-[150] flex items-center justify-center touch-none select-none md:bottom-8 md:right-8 ${isMobileMenuOpen ? 'pointer-events-none opacity-0 translate-y-4 scale-95 md:pointer-events-auto md:opacity-100 md:translate-y-0 md:scale-100' : 'bottom-5 md:bottom-8'} ${isDraggingWhatsApp ? 'cursor-grabbing' : 'hover:scale-110'}`}
        style={{ transform: `translate3d(${floatingOffset.x}px, ${floatingOffset.y}px, 0)` }}
      >
        <MessageCircle size={32} />
      </a>

      <footer className="bg-gray-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-10">
            <UtensilsCrossed size={48} className="text-accent" />
            <span className="text-4xl font-bold serif tracking-tighter">Catering SanMor</span>
          </div>
          <p className="max-w-2xl mx-auto text-gray-400 mb-12 text-xl leading-relaxed italic">
            "Elevando tus eventos a través de la excelencia gastronómica, un servicio impecable y la pasión por el detalle."
          </p>
          <div className="flex flex-wrap justify-center gap-10 mb-16 text-lg font-bold">
            <a href="#inicio" className="hover:text-accent transition-colors">Inicio</a>
            <a href="#sobre-nosotros" className="hover:text-accent transition-colors">Nosotros</a>
            <a href="#galeria" className="hover:text-accent transition-colors">Galería</a>
            <a href="#menu" className="hover:text-accent transition-colors">Menús</a>
            <a href="#reserva" className="hover:text-accent transition-colors">Reservas</a>
            <a href="#contacto" className="hover:text-accent transition-colors">Contacto</a>
          </div>
          <div className="w-24 h-px bg-gray-800 mx-auto mb-10"></div>
          <p className="text-gray-500 text-sm uppercase tracking-[0.3em]">
            © 2026 Catering SanMor. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
