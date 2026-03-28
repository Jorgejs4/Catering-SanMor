import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "¿Con cuánta antelación debo reservar?",
    answer: "Recomendamos reservar al menos con 2 meses de antelación para asegurar disponibilidad, especialmente en temporada alta."
  },
  {
    question: "¿Ofrecen opciones para dietas especiales?",
    answer: "Sí, adaptamos nuestros menús para celíacos, vegetarianos, veganos y cualquier otra alergia o intolerancia alimentaria."
  },
  {
    question: "¿Cuál es el número mínimo de personas?",
    answer: "Nuestro servicio estándar requiere un mínimo de 15 personas, aunque podemos estudiar casos particulares para eventos íntimos."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <h2 className="section-title text-center">Preguntas Frecuentes</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button 
                className="faq-question" 
                onClick={() => toggleFAQ(index)}
              >
                <span className="faq-text">{faq.question}</span>
                {openIndex === index ? <ChevronUp /> : <ChevronDown />}
              </button>
              <div 
                className={`faq-answer ${openIndex === index ? 'open' : ''}`}
              >
                <p className="faq-answer-content">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .faq-section { background-color: white; padding: 2rem 0 6rem; }
        .faq-list { max-width: 800px; margin: 3rem auto 0; }
        .faq-item {
          border: 1px solid #eee;
          border-radius: 1.5rem;
          margin-bottom: 1rem;
          overflow: hidden;
          background: #fff;
        }
        .faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.75rem 1.75rem;
          background: none;
          border: none;
          text-align: left;
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--primary);
          cursor: pointer;
        }
        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease-out;
          background-color: #f9f9f9;
        }
        .faq-answer.open { max-height: 260px; }
        .faq-answer-content { padding: 0 1.75rem 1.75rem; color: #555; line-height: 1.75; }
        @media (max-width: 640px) {
          .faq-section { padding: 1rem 0 5rem; }
          .faq-question { padding: 1.4rem 1.25rem; }
          .faq-answer-content { padding: 0 1.25rem 1.4rem; }
        }
      `}</style>
    </section>
  );
};

export default FAQ;
