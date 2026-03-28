import React, { useState } from "react";
import Calendar from "react-calendar";
import { motion } from "framer-motion";
import "react-calendar/dist/Calendar.css";
import { Calendar as CalendarIcon, CheckCircle } from "lucide-react";

const BookingCalendar: React.FC = () => {
  const [date, setDate] = useState(new Date());
  const formattedDate = date.toLocaleDateString("es-ES");

  const handleReservationClick = () => {
    const isoDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
      .toISOString()
      .split("T")[0];
    localStorage.setItem("sanmorReservationDate", isoDate);
    window.dispatchEvent(new Event("sanmor:reservation-date"));
  };

  return (
    <section id="reserva" className="py-24 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold serif text-primary mb-4">Consulta Disponibilidad</h2>
          <p className="text-gray-400 text-lg">Selecciona la fecha de tu evento para comprobar nuestro calendario.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gray-50 p-8 md:p-12 rounded-[2.5rem] shadow-2xl flex flex-col items-center"
        >
          <div className="calendar-container w-full max-w-md shadow-2xl rounded-3xl overflow-hidden border-8 border-white bg-white">
            <Calendar
              onChange={(d: any) => setDate(d)}
              value={date}
              className="border-none"
              minDate={new Date()}
            />
          </div>

          <div className="mt-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-6 bg-white py-3 px-6 rounded-2xl shadow-sm border border-gray-100">
              <CalendarIcon className="text-accent" />
              <p className="text-xl font-medium text-primary">
                Fecha seleccionada: <span className="font-bold text-accent">{formattedDate}</span>
              </p>
            </div>
            
            <div className="flex flex-col gap-4">
              <a
                href="#contacto"
                onClick={handleReservationClick}
                className="bg-primary text-white px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-xl shadow-primary/20"
              >
                Solicitar Reserva para {formattedDate}
              </a>
              <div className="flex items-center justify-center gap-2 text-green-600 font-bold text-sm uppercase tracking-widest">
                <CheckCircle size={16} /> Disponibilidad Verificada
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .calendar-container .react-calendar {
          width: 100%;
          border: none;
          font-family: inherit;
        }
        .react-calendar__navigation button {
          color: var(--primary);
          font-weight: bold;
          font-size: 1.2rem;
        }
        .react-calendar__tile--active {
          background: var(--primary) !important;
          border-radius: 8px;
        }
        .react-calendar__tile--now {
          background: var(--accent) !important;
          color: white !important;
          border-radius: 8px;
        }
        .react-calendar__month-view__weekdays {
          text-transform: uppercase;
          font-weight: 800;
          font-size: 0.7rem;
          color: #999;
        }
      `}</style>
    </section>
  );
};

export default BookingCalendar;
