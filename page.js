"use client"

import { useState, useEffect } from 'react';
import { MenuButton, Navigation } from './Navigation';
import HomePage from './HomePage';
import { SECTIONS, COLORS } from './constants';

export default function SpeedApp() {
  const [currentSection, setCurrentSection] = useState('SPEED008');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  
  // Manejar el scroll para el menú
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Página genérica para otras secciones
  const GenericPage = ({ title, content }) => (
    <main className="relative min-h-screen bg-black flex items-center justify-center">
      <div style={{
        textAlign: 'center',
        color: 'white',
        maxWidth: '800px',
        padding: '40px'
      }}>
        <h1 style={{
          fontSize: '120px',
          fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
          fontWeight: '780',
          letterSpacing: '-0.09em',
          marginBottom: '40px',
          color: COLORS.numberColor
        }}>
          {title}
        </h1>
        <div style={{
          fontSize: '18px',
          lineHeight: '1.6',
          fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
          fontWeight: '400'
        }}>
          {content}
        </div>
      </div>
    </main>
  );
  
  const getSectionContent = () => {
    switch(currentSection) {
      case 'SPEED008':
        return <HomePage />;
      case 'US':
        return <GenericPage 
          title="NOSOTROS" 
          content="Somos un equipo especializado en ingeniería de competición y desarrollo tecnológico para automovilismo." 
        />;
      case 'METODOLOGÍA':
        return <GenericPage 
          title="METODOLOGÍA" 
          content="Nuestra metodología se basa en análisis de datos en tiempo real, telemetría avanzada y optimización continua del rendimiento." 
        />;
      case 'PALMARÉS':
        return <GenericPage 
          title="PALMARÉS" 
          content="Logros y victorias conseguidos a lo largo de nuestra trayectoria en diferentes categorías del automovilismo." 
        />;
      case 'DISCIPLINAS':
        return <GenericPage 
          title="DISCIPLINAS" 
          content="Especialistas en karting, fórmulas junior, GT, resistencia y otras categorías del motorsport." 
        />;
      case 'CONTACTO':
        return <GenericPage 
          title="CONTACTO" 
          content="Madrid, España | info@speed4t.com | +34 XXX XXX XXX" 
        />;
      case 'CIRCUITOS':
        return <GenericPage 
          title="CIRCUITOS" 
          content="Conocimiento profundo de los principales circuitos nacionales e internacionales." 
        />;
      default:
        return <HomePage />;
    }
  };
  
  return (
    <div>
      <MenuButton 
        onClick={() => setIsMenuOpen(true)} 
        scrollY={scrollY}
        isMenuOpen={isMenuOpen}
      />
      <Navigation 
        isMenuOpen={isMenuOpen}
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
        onClose={() => setIsMenuOpen(false)}
      />
      {getSectionContent()}
    </div>
  );
}