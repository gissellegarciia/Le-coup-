"use client"

import { useState, useEffect } from 'react';

// Constantes locales
const COLORS = {
  numberColor: "#ffd600",
  secondaryColor: "#ffd600"
};

const TEXT_LINES = [
  <div key="1">SINCE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2013</div>,
  <div key="2">FOR&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;WINNERS</div>,
  <div key="3">SMART&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ENGINEERING</div>,
  <div key="4">PROFESIONAL&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; KARTING</div>
];

const formatTime = (timeInMs) => {
  if (timeInMs === null) return "--:--.---";
  
  const totalSeconds = Math.floor(timeInMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = timeInMs % 1000;
  
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
};

const getRotatedLines = (index) => {
  return [
    TEXT_LINES[(index + 1) % 4],
    TEXT_LINES[(index + 2) % 4],
    TEXT_LINES[(index + 3) % 4],
    TEXT_LINES[index % 4]
  ];
};

export default function HomePage() {
  const [currentLap, setCurrentLap] = useState(30);
  const [lapTime, setLapTime] = useState(0);
  const [stintNumber, setStintNumber] = useState(1);
  const [textRotationIndex, setTextRotationIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [windowHeight, setWindowHeight] = useState(800);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined') {
      setWindowHeight(window.innerHeight);
    }
  }, []);

  useEffect(() => {
    if (!isClient || typeof window === 'undefined') return;

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleResize = () => {
      setWindowHeight(window.innerHeight);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [isClient]);

  useEffect(() => {
    let startTime = Date.now();
    const lapDuration = 55000;
    let currentLap = 30;
    let stintCount = 1;
    const stintSize = 30;
    
    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = now - startTime;
      
      setLapTime(elapsed % lapDuration);
      
      if (elapsed >= lapDuration) {
        startTime = now;
        currentLap++;
        setCurrentLap(currentLap);
        
        if (currentLap % stintSize === 0) {
          stintCount++;
          setStintNumber(stintCount);
        }
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, []);
  
  useEffect(() => {
    const textRotateInterval = setInterval(() => {
      setTextRotationIndex(prev => (prev + 1) % 4);
    }, 3000);
    
    return () => clearInterval(textRotateInterval);
  }, []);

  const rotatedLines = getRotatedLines(textRotationIndex);
  const portadaTransform = Math.min(scrollY, windowHeight);
  
  // Calcular si los elementos deben ser visibles
  const scrollThreshold = 100;
  const shouldShowElements = scrollY > scrollThreshold;
  
  // Calcular la opacidad para una transición suave
  const elementOpacity = scrollY > scrollThreshold ? 
    Math.min(1, (scrollY - scrollThreshold) / 200) : 0;

  return (
    <div style={{ 
      height: '200vh',
      position: 'relative'
    }}>
      
      {/* Contador TIME/LAP/STINT - Solo visible al hacer scroll */}
      <div style={{
        position: 'fixed',
        top: '40px',
        left: '20px',
        color: 'white',
        fontFamily: 'monospace',
        fontSize: '12px',
        lineHeight: '1.2',
        zIndex: 10,
        opacity: elementOpacity,
        transition: 'opacity 0.3s ease-in-out',
        pointerEvents: shouldShowElements ? 'auto' : 'none'
      }}>
        <table style={{ 
          borderCollapse: 'collapse', 
          width: '180px',
          backgroundColor: 'transparent',
          tableLayout: 'fixed'
        }}>
          <tbody>
            <tr>
              <td style={{ width: '10px', paddingBottom: '6px' }}></td>
              <td style={{ width: '75px', paddingBottom: '6px' }}>
                <span style={{ 
                  color: COLORS.secondaryColor, 
                  fontSize: '10px', 
                  textTransform: 'uppercase',
                  fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
                  fontWeight: '600',
                  letterSpacing: '-0.05em'
                }}>TIME</span>
              </td>
              <td style={{ textAlign: 'right', paddingBottom: '6px' }}>
                <span style={{ color: COLORS.numberColor, fontSize: '14px' }}>{formatTime(lapTime)}</span>
              </td>
            </tr>
            <tr>
              <td style={{ width: '10px', paddingBottom: '6px' }}></td>
              <td style={{ paddingBottom: '6px' }}>
                <span style={{ 
                  color: COLORS.secondaryColor, 
                  fontSize: '10px', 
                  textTransform: 'uppercase',
                  fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
                  fontWeight: '600',
                  letterSpacing: '-0.05em'
                }}>LAP</span>
              </td>
              <td style={{ textAlign: 'right', paddingBottom: '6px' }}>
                <span style={{ color: COLORS.numberColor, fontSize: '14px' }}>{currentLap}</span>
              </td>
            </tr>
            <tr>
              <td style={{ width: '10px' }}></td>
              <td>
                <span style={{ 
                  color: COLORS.secondaryColor, 
                  fontSize: '10px', 
                  textTransform: 'uppercase',
                  fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
                  fontWeight: '600',
                  letterSpacing: '-0.05em'
                }}>STINT</span>
              </td>
              <td style={{ textAlign: 'right' }}>
                <span style={{ color: COLORS.numberColor, fontSize: '14px' }}>{stintNumber}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Línea separadora vertical - VUELTO A POSICIÓN ORIGINAL */}
      <div style={{
        position: 'fixed',
        top: '42px', // Vuelto a la posición original
        right: '125px',
        width: '1px',
        height: '25px',
        backgroundColor: COLORS.secondaryColor,
        zIndex: 10,
        opacity: elementOpacity,
        transition: 'opacity 0.3s ease-in-out',
        pointerEvents: 'none'
      }} />

      {/* Texto LE COUPÉ® | KARTING - VUELTO A POSICIÓN ORIGINAL */}
      <div style={{
        position: 'fixed',
        top: '40px', // Vuelto a la posición original
        right: '135px', // Mantenido igual
        color: COLORS.numberColor,
        fontSize: '10px',
        fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
        fontWeight: '600',
        letterSpacing: '-0.05em',
        lineHeight: '1.3',
        textTransform: 'uppercase',
        textAlign: 'right',
        zIndex: 10,
        opacity: elementOpacity,
        transition: 'opacity 0.3s ease-in-out',
        pointerEvents: shouldShowElements ? 'auto' : 'none'
      }}>
        <div>LE COUPÉ® | KARTING</div>
        <div>2025 - MADRID ESP</div>
      </div>

      {/* Imagen de portada */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundImage: 'url(/portada.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundColor: '#000',
        backgroundRepeat: 'no-repeat',
        transform: `translateY(-${portadaTransform}px)`,
        zIndex: 2,
        transition: 'transform 0.1s ease-out'
      }} />

      {/* Contenido principal */}
      <div style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1
      }}>
        <main className="relative min-h-screen bg-black flex items-center">
          <div style={{
            width: '1100px',
            height: '740px',
            marginLeft: '-70px',
            marginTop: '35px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <div style={{ lineHeight: 1, display: 'flex', alignItems: 'center' }}>
              <span style={{
                color: 'white',
                fontWeight: 780,
                fontSize: '230px',
                letterSpacing: '-0.09em',
                fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
                display: 'inline-block'
              }}>
                SPEED
              </span>
              <span style={{
                marginLeft: '-22px',
                width: '100px',
                height: '100px',
                border: '9px solid white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px',
                color: 'white',
                fontWeight: 'bold',
                fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
                boxSizing: 'border-box',
                marginTop: '-102px'
              }}>
                4T
              </span>
            </div>

            <div style={{
              color: 'white',
              fontWeight: 600,
              fontSize: '240px',
              letterSpacing: '-0.04em',
              fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
              marginTop: '-90px',
              marginLeft: '9px'
            }}>
              008
            </div>

            <div style={{
              position: 'absolute',
              bottom: '190px',
              right: '623px',
              color: 'white',
              fontFamily: 'monospace',
              fontSize: '12px',
              lineHeight: '1.3',
              zIndex: 1
            }}>
              <table style={{ 
                borderCollapse: 'collapse', 
                width: '180px',
                backgroundColor: 'transparent',
                tableLayout: 'fixed'
              }}>
                <tbody>
                  <tr>
                    <td style={{ width: '10px', paddingBottom: '6px' }}></td>
                    <td>
                      <div style={{ 
                        color: COLORS.secondaryColor, 
                        textTransform: 'uppercase',
                        fontFamily: "'Barlow Semi Condensed', Arial, sans-serif",
                        fontWeight: '600',
                        letterSpacing: '-0.05em',
                        lineHeight: '1.8'
                      }}>
                        <div>{rotatedLines[0]}</div>
                        {rotatedLines[1]}
                        {rotatedLines[2]}
                        {rotatedLines[3]}
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}