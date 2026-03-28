import React, { useEffect, useState } from 'react';

const RESERVATION_STORAGE_KEY = 'sanmorReservationDate';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    requestType: 'consulta',
    eventType: 'Boda',
    eventDate: '',
    guestCount: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    const syncReservationDate = () => {
      const savedDate = localStorage.getItem(RESERVATION_STORAGE_KEY);
      if (!savedDate) return;

      setFormData((current) => ({
        ...current,
        requestType: 'reserva',
        eventDate: current.eventDate || savedDate,
        message: current.message || `Quiero consultar disponibilidad para la fecha ${savedDate}.`,
      }));
    };

    syncReservationDate();
    window.addEventListener('sanmor:reservation-date', syncReservationDate);
    return () => window.removeEventListener('sanmor:reservation-date', syncReservationDate);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          phone: '',
          email: '',
          message: '',
          requestType: 'consulta',
          eventType: 'Boda',
          eventDate: '',
          guestCount: '',
        });
        localStorage.removeItem(RESERVATION_STORAGE_KEY);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contacto" className="contact-section">
      <div className="container">
        <h2 className="section-title text-center">Déjanos tus datos</h2>
        <p className="section-subtitle text-center">Déjanos todos los datos clave del evento y te responderemos con una propuesta cuidada y rápida.</p>
        
        <div className="contact-card">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="requestType">Tipo de solicitud</label>
                <select
                  id="requestType"
                  name="requestType"
                  value={formData.requestType}
                  onChange={(e) => setFormData({ ...formData, requestType: e.target.value })}
                >
                  <option value="consulta">Consulta general</option>
                  <option value="reserva">Reserva</option>
                  <option value="presupuesto">Presupuesto</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="eventType">Tipo de evento</label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                >
                  <option value="Boda">Boda</option>
                  <option value="Empresa">Empresa</option>
                  <option value="Cocktail">Cocktail</option>
                  <option value="Privado">Privado</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="name">Nombre Completo *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
                placeholder="Juan Pérez"
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Teléfono *</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  required 
                  placeholder="600 000 000"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  placeholder="juan@ejemplo.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="eventDate">Fecha del evento</label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="guestCount">Número de invitados</label>
                <input
                  type="number"
                  id="guestCount"
                  name="guestCount"
                  min="1"
                  value={formData.guestCount}
                  onChange={handleChange}
                  placeholder="120"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Cuéntanos sobre tu evento</label>
              <textarea 
                id="message" 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                rows={4}
                placeholder="Fecha estimada, número de invitados..."
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className={`btn btn-primary submit-btn ${status === 'loading' ? 'loading' : ''}`}
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Enviando...' : 'Enviar Solicitud'}
            </button>
            
            {status === 'success' && (
              <p className="status-msg success">¡Gracias! Te llamaremos muy pronto.</p>
            )}
            {status === 'error' && (
              <p className="status-msg error">Hubo un error. Por favor, inténtalo de nuevo.</p>
            )}
          </form>
        </div>
      </div>

      <style>{`
        .contact-section { background-color: var(--background); padding: 2rem 0 6rem; }
        .section-subtitle { margin-bottom: 3rem; color: #666; padding-inline: 0.75rem; }
        .contact-card {
          max-width: 700px;
          margin: 0 auto;
          background: white;
          padding: 3rem;
          border-radius: 2rem;
          box-shadow: var(--shadow);
          border: 1px solid rgba(212, 163, 115, 0.15);
        }
        .contact-form { display: flex; flex-direction: column; gap: 1.75rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.7rem; }
        label { font-weight: 600; font-size: 0.9rem; color: var(--primary); }
        input, textarea, select {
          padding: 1rem 1.05rem;
          border: 1px solid #ddd;
          border-radius: 0.9rem;
          font-family: inherit;
          background: #fff;
        }
        input:focus, textarea:focus, select:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 2px rgba(212, 163, 115, 0.2);
        }
        .submit-btn { width: 100%; font-size: 1.1rem; padding: 1rem; }
        .status-msg { margin-top: 1rem; text-align: center; font-weight: 600; }
        .success { color: #2d6a4f; }
        .error { color: #c1121f; }
        @media (max-width: 600px) {
          .contact-section { padding: 1rem 0 5rem; }
          .contact-card { padding: 1.6rem; border-radius: 1.6rem; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default ContactForm;
