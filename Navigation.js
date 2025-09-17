"use client"

import { useState, useRef, useEffect } from 'react';
import { COLORS, SECTIONS } from './constants';

export const StaggeredMenu = ({ isOpen, onClose, onSectionChange }) => {
  const panelRef = useRef(null);
  const preLayersRef = useRef([]);

  // Mapear SECTIONS a formato de menú
  const menuItems = SECTIONS.map((section, index) => ({
    label: section,
    ariaLabel: `Go to ${section}`,
    section: section
  }));

  useEffect(() => {
    if (isOpen) {
      // Animar entrada de capas
      setTimeout(() => {
        preLayersRef.current.forEach((layer, i) => {
          if (layer) {
            layer.style.transform = 'translateX(0%)';
            layer.style.transition = `transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.07}s`;
          }
        });
      }, 10);

      // Animar panel principal
      setTimeout(() => {
        if (panelRef.current) {
          panelRef.current.style.transform = 'translateX(0%)';
          panelRef.current.style.transition = 'transform 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        }
      }, 150);

      // Animar elementos del menú con la lógica del HTML
      setTimeout(() => {
        const itemLabels = document.querySelectorAll('.menu-item-label');
        const menuItemButtons = document.querySelectorAll('.staggered-menu-item');
        
        // Configurar estado inicial
        itemLabels.forEach(label => {
          label.style.transform = 'translateY(30px)';
          label.style.opacity = '0';
          label.style.transition = 'none';
        });

        menuItemButtons.forEach(button => {
          button.style.setProperty('--number-opacity', '0');
        });

        // Animar palabras con stagger
        itemLabels.forEach((label, i) => {
          setTimeout(() => {
            label.style.transform = 'translateY(0px)';
            label.style.opacity = '1';
            label.style.transition = 'transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1), opacity 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)';
          }, 500 + (i * 100)); // 0.5s delay inicial + 0.1s entre cada una
        });

        // Animar números después
        setTimeout(() => {
          menuItemButtons.forEach((button, i) => {
            setTimeout(() => {
              button.style.setProperty('--number-opacity', '1');
              button.style.transition = '--number-opacity 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)';
            }, i * 80);
          });
        }, 700); // Aparecen después de las palabras
      }, 150);
    } else {
      // Animar salida
      const allElements = [panelRef.current, ...preLayersRef.current];
      allElements.forEach(el => {
        if (el) {
          el.style.transform = 'translateX(100%)';
          el.style.transition = 'transform 0.32s cubic-bezier(0.55, 0.055, 0.675, 0.19)';
        }
      });

      // Reset elementos para próxima apertura
      setTimeout(() => {
        const itemLabels = document.querySelectorAll('.menu-item-label');
        const menuItemButtons = document.querySelectorAll('.staggered-menu-item');

        itemLabels.forEach(label => {
          label.style.transform = 'translateY(30px)';
          label.style.opacity = '0';
          label.style.transition = 'none';
        });

        menuItemButtons.forEach(button => {
          button.style.setProperty('--number-opacity', '0');
        });
      }, 320);
    }
  }, [isOpen]);

  const handleMenuItemClick = (section) => {
    onSectionChange(section);
    onClose();
  };

  return (
    <div className="staggered-menu-container">
      {/* Background Layers */}
      <div 
        className="staggered-menu-layers"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '556px',
          pointerEvents: 'none',
          zIndex: 1001
        }}
      >
        <div 
          ref={el => preLayersRef.current[0] = el}
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            height: '100%',
            width: '100%',
            transform: 'translateX(100%)',
            background: '#1a1a1a'
          }}
        />
        <div 
          ref={el => preLayersRef.current[1] = el}
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            height: '100%',
            width: '100%',
            transform: 'translateX(100%)',
            background: '#0d0d0d'
          }}
        />
      </div>

      {/* Botón Exit con animación de texto */}
      <MenuButton 
        isOpen={isOpen} 
        onClick={onClose}
        style={{
          position: 'fixed',
          top: '34px',
          right: '30px',
          zIndex: 1003,
          opacity: isOpen ? 1 : 0,
          transition: 'opacity 0.3s ease-in-out',
          pointerEvents: isOpen ? 'auto' : 'none'
        }}
      />

      {/* Menu Panel */}
      <aside 
        ref={panelRef}
        aria-hidden={!isOpen}
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '556px',
          height: '100vh',
          background: '#000',
          zIndex: 1002,
          transform: 'translateX(100%)',
          overflow: 'visible'
        }}
      >
        <div 
          style={{
            width: '100%',
            height: '100vh',
            background: '#000',
            padding: '24px',
            paddingLeft: '62px',
            paddingTop: '110px',
            paddingBottom: '32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '32px',
            overflow: 'visible'
          }}
        >
          <ul 
            className="staggered-menu-list"
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              background: '#000',
              display: 'flex',
              flexDirection: 'column',
              gap: '38px', // 1cm de separación
              flex: 1,
              width: '100%',
              height: '100%',
              counterReset: 'menuCounter',
              overflow: 'visible'
            }}
          >
            {menuItems.map((item, idx) => (
              <li 
                key={item.label} 
                style={{
                  position: 'relative',
                  overflow: 'visible',
                  background: '#000',
                  margin: 0,
                  padding: 0,
                  counterIncrement: 'menuCounter',
                  height: 'auto',
                  lineHeight: 1
                }}
              >
                <button 
                  onClick={() => handleMenuItemClick(item.section)}
                  className="staggered-menu-item"
                  aria-label={item.ariaLabel}
                  style={{
                    position: 'relative',
                    display: 'inline-block',
                    color: 'white',
                    fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
                    fontWeight: '500',
                    fontSize: '2.95rem',
                    lineHeight: 1,
                    letterSpacing: '-1px',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    paddingRight: 0,
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    width: 'auto',
                    textAlign: 'left',
                    '--number-opacity': '0',
                    transition: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.setProperty('color', COLORS.numberColor, 'important');
                    e.target.style.setProperty('transition', 'none', 'important');
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.setProperty('color', 'white', 'important');
                    e.target.style.setProperty('transition', 'none', 'important');
                  }}
                >
                  <span 
                    className="menu-item-label"
                    style={{
                      display: 'inline-block',
                      transform: 'translateY(30px)',
                      opacity: 0,
                      willChange: 'transform, opacity'
                    }}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <style jsx>{`
        .staggered-menu-item::after {
          content: counter(menuCounter, decimal-leading-zero);
          position: absolute;
          top: -0.1em;
          right: -30px;
          font-size: 18px;
          font-weight: 400;
          color: ${COLORS.numberColor} !important;
          opacity: var(--number-opacity, 0);
          letter-spacing: 0;
          pointer-events: none;
          user-select: none;
        }

        @media (max-width: 768px) {
          .staggered-menu-layers,
          aside {
            width: min(350px, 80vw) !important;
          }

          .staggered-menu-item {
            font-size: 2.2rem !important;
          }
        }
      `}</style>
    </div>
  );
};

// Componente para botón con animación de texto Info/Exit
export const MenuButton = ({ onClick, scrollY, isMenuOpen, isOpen, style }) => {
  const [textLines, setTextLines] = useState(['Info']);
  const textInnerRef = useRef(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const animateTextTransition = (opening) => {
    if (isAnimating) return;
    setIsAnimating(true);

    // Lógica exacta del menú HTML original
    const currentLabel = opening ? 'Info' : 'Exit';
    const targetLabel = opening ? 'Exit' : 'Info';
    const cycles = 1; // transición más limpia y notoria
    
    // Construir secuencia exactamente como en el HTML
    const seq = [currentLabel];
    let last = currentLabel;
    for (let i = 0; i < cycles; i++) {
      last = last === 'Info' ? 'Close' : 'Info';
      seq.push(last);
    }
    if (last !== targetLabel) seq.push(targetLabel);
    seq.push(targetLabel);

    // Actualizar las líneas HTML dinámicamente
    setTextLines(seq);

    // Resetear posición inicial
    if (textInnerRef.current) {
      textInnerRef.current.style.willChange = 'transform';
      textInnerRef.current.style.backfaceVisibility = 'hidden';
      textInnerRef.current.style.transform = 'translate3d(0, 0%, 0)';
      textInnerRef.current.style.transition = 'none';
    }

    // Usar requestAnimationFrame para fluidez
    requestAnimationFrame(() => {
      requestAnimationFrame(() => { // Doble RAF para asegurar render
        if (textInnerRef.current) {
          const lineCount = seq.length;
          const finalShift = ((lineCount - 1) / lineCount) * 100;
          const duration = 1.1 + lineCount * 0.05; // más lento para percibir fluidez
          
          // Easing muy suave (easeOutExpo-ish)
          textInnerRef.current.style.transition = `transform ${duration}s cubic-bezier(0.19, 1, 0.22, 1)`;
          textInnerRef.current.style.transform = `translate3d(0, -${finalShift}%, 0)`;

          // Al completar, resetear para próximo uso
          setTimeout(() => {
            setIsAnimating(false);
            setTextLines([targetLabel]);
            if (textInnerRef.current) {
              textInnerRef.current.style.transform = 'translate3d(0, 0%, 0)';
              textInnerRef.current.style.transition = 'none';
            }
          }, duration * 1000 + 100); // +100ms buffer
        }
      });
    });
  };

  const handleClick = () => {
    if (typeof isOpen !== 'undefined') {
      // Es el botón Exit del menú
      animateTextTransition(false); // Exit → Info
    } else {
      // Es el botón Info principal
      animateTextTransition(true); // Info → Exit
    }
    
    // Llamar onClick después de un pequeño delay para que se vea la animación
    setTimeout(() => {
      onClick();
    }, 200);
  };

  // Resetear al estado correcto cuando el menú cambia
  useEffect(() => {
    if (!isAnimating) {
      if (typeof isOpen !== 'undefined') {
        // Botón Exit: debe mostrar "Exit" cuando está abierto
        setTextLines(['Exit']);
      } else {
        // Botón Info: debe mostrar "Info" cuando el menú está cerrado
        setTextLines(['Info']);
      }
      
      // Asegurar posición correcta
      if (textInnerRef.current) {
        textInnerRef.current.style.transform = 'translate3d(0, 0%, 0)';
        textInnerRef.current.style.transition = 'none';
      }
    }
  }, [isOpen, isMenuOpen, isAnimating]);

  // Calcular visibilidad para botón principal
  if (typeof isOpen === 'undefined') {
    const scrollThreshold = 100;
    const shouldShow = scrollY > scrollThreshold;
    const elementOpacity = scrollY > scrollThreshold ? 
      Math.min(1, (scrollY - scrollThreshold) / 200) : 0;

    if (isMenuOpen) return null;

    return (
      <div style={{
        position: 'fixed',
        top: '34px',
        right: '30px',
        zIndex: 1004,
        opacity: elementOpacity,
        transition: 'opacity 0.3s ease-in-out',
        pointerEvents: shouldShow ? 'auto' : 'none'
      }}>
        <MenuButtonContent onClick={handleClick} textLines={textLines} textInnerRef={textInnerRef} />
      </div>
    );
  }

  // Botón Exit del menú
  return (
    <div style={style}>
      <MenuButtonContent onClick={handleClick} textLines={textLines} textInnerRef={textInnerRef} />
    </div>
  );
};

const MenuButtonContent = ({ onClick, textLines, textInnerRef }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  return (
    <button
      onClick={() => {
        setIsAnimating(true);
        onClick();
        // Reset después de la animación
        setTimeout(() => setIsAnimating(false), 1500);
      }}
      aria-label="Toggle menu"
      style={{ 
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        color: isHovered || isAnimating ? COLORS.numberColor : 'white',
        fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
        fontWeight: '600',
        fontSize: '16px',
        padding: '8px 12px',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        overflow: 'hidden',
        transition: 'color 0.2s ease'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span 
        style={{
          position: 'relative',
          height: '1em',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,1) 20%, rgba(0,0,0,1) 80%, rgba(0,0,0,0))',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,1) 20%, rgba(0,0,0,1) 80%, rgba(0,0,0,0))'
        }}
      >
        <span 
          ref={textInnerRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            lineHeight: 1,
            transform: 'translateY(0%)',
            transition: 'transform 0s ease' // Se sobreescribe dinámicamente
          }}
        >
          {textLines.map((line, i) => (
            <span 
              key={i}
              style={{
                display: 'block',
                height: '1em',
                lineHeight: 1
              }}
            >
              {line}
            </span>
          ))}
        </span>
      </span>
      <span 
        style={{
          position: 'relative',
          width: '16px',
          height: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }}
      >
        <span 
          style={{
            position: 'absolute',
            width: '100%',
            height: '2px',
            backgroundColor: 'currentColor',
            borderRadius: '1px',
            transform: 'rotate(0deg)'
          }}
        ></span>
        <span 
          style={{
            position: 'absolute',
            width: '100%',
            height: '2px',
            backgroundColor: 'currentColor',
            borderRadius: '1px',
            transform: 'rotate(90deg)'
          }}
        ></span>
      </span>
    </button>
  );
};

export const Navigation = ({ isMenuOpen, currentSection, onSectionChange, onClose }) => {
  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0, 0, 0, 0.8)',
          zIndex: 1000,
          opacity: isMenuOpen ? 1 : 0,
          visibility: isMenuOpen ? 'visible' : 'hidden',
          transition: 'opacity 0.3s ease-in-out, visibility 0.3s ease-in-out',
          backdropFilter: isMenuOpen ? 'blur(2px)' : 'none'
        }}
      />

      {/* Menú staggered con mejoras del menú HTML */}
      <StaggeredMenu 
        isOpen={isMenuOpen}
        onClose={onClose}
        onSectionChange={onSectionChange}
      />
    </>
  );
};