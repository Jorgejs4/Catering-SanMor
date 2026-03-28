import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  "https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  "https://images.unsplash.com/photo-1530101121243-c99ff3cd50bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80"
];

const Carousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="carousel-section">
      <div className="container relative overflow-hidden">
        <h2 className="section-title text-center">Nuestros Momentos</h2>
        <div className="carousel-container">
          <button onClick={prevSlide} className="carousel-btn left">
            <ChevronLeft size={32} />
          </button>
          
          <div className="carousel-track">
            {images.map((img, index) => (
              <div 
                key={index} 
                className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
                style={{ opacity: index === currentIndex ? 1 : 0 }}
              >
                <img src={img} alt={`Slide ${index}`} className="carousel-img" />
              </div>
            ))}
          </div>

          <button onClick={nextSlide} className="carousel-btn right">
            <ChevronRight size={32} />
          </button>
        </div>
      </div>

      <style>{`
        .carousel-section { background-color: #f0f0f0; }
        .section-title { margin-bottom: 3rem; font-size: 2.5rem; }
        .carousel-container { position: relative; height: 500px; width: 100%; }
        .carousel-track { width: 100%; height: 100%; position: relative; }
        .carousel-slide { position: absolute; top: 0; left: 0; width: 100%; height: 100%; transition: opacity 0.8s ease-in-out; }
        .carousel-img { width: 100%; height: 100%; object-fit: cover; border-radius: 12px; }
        .carousel-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          background: rgba(255, 255, 255, 0.5);
          border: none;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s;
        }
        .carousel-btn:hover { background: rgba(255, 255, 255, 0.9); }
        .left { left: 20px; }
        .right { right: 20px; }
        @media (max-width: 768px) {
          .carousel-container { height: 300px; }
        }
      `}</style>
    </section>
  );
};

export default Carousel;
