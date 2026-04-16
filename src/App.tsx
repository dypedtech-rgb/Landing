/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type LayoutType = 'right' | 'center';
type TextAnimType = 'letter-fade' | 'letter-shift' | 'cinema-scale' | 'blur-focus' | 'mask-wipe' | 'condense';

interface VideoOption {
  id: string;
  hash: string;
  layout: LayoutType;
  grayscale?: boolean;
  textAnim: TextAnimType;
}

const ANIM_LABELS: Record<TextAnimType, string> = {
  'letter-fade': 'Letra a Letra',
  'letter-shift': 'Cascada',
  'cinema-scale': 'Título de Cine',
  'blur-focus': 'Enfoque',
  'mask-wipe': 'Barrido',
  'condense': 'Condensación',
};

const videos: VideoOption[] = [
  { id: '1182778612', hash: '38a2a353c2', layout: 'right', textAnim: 'cinema-scale' },
  { id: '1182778562', hash: '77b413d2e9', layout: 'center', textAnim: 'letter-fade' },
  { id: '1182778533', hash: 'e0b8d49889', layout: 'right', textAnim: 'mask-wipe' },
  { id: '1182778495', hash: '86e6c3db3e', layout: 'right', textAnim: 'condense' },
  { id: '1182778454', hash: '8d725adfec', layout: 'center', textAnim: 'letter-shift' },
  { id: '1182778373', hash: '10a4b1483e', layout: 'center', textAnim: 'blur-focus' },
  { id: '1182778328', hash: '1941bcada6', layout: 'center', textAnim: 'cinema-scale', grayscale: true },
  { id: '1182778264', hash: '709e878d19', layout: 'right', textAnim: 'letter-fade' },
  { id: '1182778160', hash: 'e32c724c0e', layout: 'right', textAnim: 'mask-wipe' },
  { id: '1182778114', hash: '63965e6298', layout: 'center', textAnim: 'condense' },
  { id: '1182778037', hash: '222b6a30ba', layout: 'center', textAnim: 'letter-shift' },
  { id: '1182778037', hash: '222b6a30ba', layout: 'center', textAnim: 'blur-focus', grayscale: true },
];

/* ═══════════════════════════════════════════════════════════
   SPLIT-TEXT: Letter-by-letter animation component
   Inspired by codepen.io/42EG4M1/pen/bVMzze
   and codepen.io/egrucza/pen/LZdPeP
   ═══════════════════════════════════════════════════════════ */
function SplitText({ 
  text, 
  mode, 
  color = 'white',
  delay = 0 
}: { 
  text: string; 
  mode: 'fade' | 'shift'; 
  color?: string;
  delay?: number;
}) {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  const letters = text.split('');
  
  if (mode === 'fade') {
    // Letter-by-letter fade in (bVMzze style)
    return (
      <span style={{ color, display: 'inline-block' }}>
        {letters.map((char, i) => (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: visible ? 1 : 0,
              transition: `opacity 0.4s ease ${delay + i * 0.06}s`,
              minWidth: char === ' ' ? '0.3em' : undefined,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    );
  }

  // Letter shift / ripple (LZdPeP style)
  return (
    <span style={{ color, display: 'inline-block' }}>
      {letters.map((char, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(20px)',
            transition: `opacity 0.5s ease ${delay + i * 0.05}s, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${delay + i * 0.05}s`,
            minWidth: char === ' ' ? '0.3em' : undefined,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

/* (Shadow3DText removed — replaced by cinema-scale in AnimatedTitle) */

/* ═══════════════════════════════════════════════════════════
   ANIMATED TITLE: Routes to the correct animation
   ═══════════════════════════════════════════════════════════ */
function AnimatedTitle({ 
  animType, 
  line1, 
  line2 
}: { 
  animType: TextAnimType; 
  line1: string; 
  line2: string;
}) {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(t);
  }, []);

  const baseStyle: React.CSSProperties = {
    fontFamily: '"Space Grotesk", system-ui, sans-serif',
    textTransform: 'uppercase' as const,
    fontWeight: 700,
    lineHeight: 0.95,
    letterSpacing: '-0.02em',
  };

  switch (animType) {
    case 'letter-fade':
      return (
        <h1 style={baseStyle} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">
          <SplitText text={line1} mode="fade" color="white" delay={0.3} />
          <SplitText text={line2} mode="fade" color="#992024" delay={0.3 + line1.length * 0.06} />
        </h1>
      );

    case 'letter-shift':
      return (
        <h1 style={baseStyle} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">
          <SplitText text={line1} mode="shift" color="white" delay={0.3} />
          <SplitText text={line2} mode="shift" color="#992024" delay={0.3 + line1.length * 0.05} />
        </h1>
      );

    case 'cinema-scale':
      return (
        <h1
          style={{
            ...baseStyle,
            opacity: visible ? 1 : 0,
            transform: visible ? 'scale(1)' : 'scale(1.12)',
            filter: visible ? 'blur(0px)' : 'blur(1px)',
            transition: 'opacity 2.2s cubic-bezier(0.22,1,0.36,1) 0.3s, transform 3s cubic-bezier(0.22,1,0.36,1) 0.3s, filter 1.8s ease 0.3s',
          }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          <span style={{ color: 'white' }}>{line1}</span>
          <span style={{ color: '#992024' }}>{line2}</span>
        </h1>
      );

    case 'blur-focus':
      return (
        <h1
          style={{
            ...baseStyle,
            opacity: visible ? 1 : 0,
            filter: visible ? 'blur(0px)' : 'blur(14px)',
            transition: 'opacity 1.6s cubic-bezier(0.22,1,0.36,1) 0.3s, filter 1.6s cubic-bezier(0.22,1,0.36,1) 0.3s',
          }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          <span style={{ color: 'white' }}>{line1}</span>
          <span style={{ color: '#992024' }}>{line2}</span>
        </h1>
      );

    case 'mask-wipe':
      return (
        <h1
          style={{
            ...baseStyle,
            clipPath: visible ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
            opacity: visible ? 1 : 0,
            transition: 'clip-path 1.4s cubic-bezier(0.16,1,0.3,1) 0.3s, opacity 0.15s ease 0.3s',
          }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          <span style={{ color: 'white' }}>{line1}</span>
          <span style={{ color: '#992024' }}>{line2}</span>
        </h1>
      );

    case 'condense':
      return (
        <h1
          style={{
            ...baseStyle,
            letterSpacing: visible ? '-0.02em' : '0.18em',
            opacity: visible ? 1 : 0,
            filter: visible ? 'blur(0px)' : 'blur(3px)',
            transition: 'letter-spacing 2s cubic-bezier(0.22,1,0.36,1) 0.3s, opacity 1.2s ease 0.3s, filter 1.2s ease 0.3s',
          }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          <span style={{ color: 'white' }}>{line1}</span>
          <span style={{ color: '#992024' }}>{line2}</span>
        </h1>
      );
  }
}

/* ═══════════════════════════════════════════════════════════
   STAGGER WRAPPER: Simple fade-in for secondary elements
   ═══════════════════════════════════════════════════════════ */
function StaggerIn({ 
  children, 
  delay = 0 
}: { 
  children: React.ReactNode; 
  delay?: number;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transition: `opacity 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════════ */
export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextOption = () => setCurrentIndex((prev) => (prev + 1) % videos.length);
  const prevOption = () => setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);

  const currentVideo = videos[currentIndex];
  const isCenter = currentVideo.layout === 'center';
  const isRight = currentVideo.layout === 'right';

  return (
    <main style={{ background: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Badge Opción */}
      <div className="fixed top-6 right-6 z-50 bg-[#FFD700] text-black font-bold px-4 py-2 rounded tracking-widest uppercase shadow-lg flex flex-col items-end">
        <span className="text-sm">Opción {(currentIndex + 1).toString().padStart(2, '0')}</span>
        <span className="text-[10px] opacity-80">
          {ANIM_LABELS[currentVideo.textAnim]}
        </span>
      </div>

      <section className="relative flex items-center overflow-hidden pt-20 min-h-[85vh] bg-black">
        {/* Video Background */}
        <div 
          className={`absolute z-0 overflow-hidden ${
            isRight ? 'inset-y-0 right-0 w-[85%] sm:w-[70%] lg:w-[60%]' : 'inset-0'
          }`}
        >
          <iframe
            key={currentVideo.id + '-' + currentIndex}
            src={`https://player.vimeo.com/video/${currentVideo.id}?h=${currentVideo.hash}&background=1&autoplay=1&loop=1&muted=1&dnt=1&transparent=1`}
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            title="Background Video"
            className="absolute top-1/2 left-1/2 w-screen border-none pointer-events-none"
            style={{
              height: '56.25vw',
              minHeight: '100%',
              minWidth: '177.78vh',
              transform: 'translate(-50%, -50%)',
              filter: currentVideo.grayscale ? 'grayscale(100%)' : 'none',
            }}
          ></iframe>
          
          {/* Overlays */}
          <div className="absolute inset-0 bg-black/20"></div>
          
          {/* Gradient to blend the hard edge when video is on the right */}
          {isRight && (
            <div className="absolute inset-y-0 left-0 w-full sm:w-[80%] lg:w-64 bg-gradient-to-r from-black via-black/90 to-transparent pointer-events-none"></div>
          )}
        </div>

        {/* Content — key forces full re-mount & animation re-trigger */}
        <div key={`content-${currentIndex}`} className="relative z-10 w-full max-w-[1280px] mx-auto px-6 lg:px-12 py-8 lg:py-6">
          <div className={`max-w-3xl ${isCenter ? 'mx-auto text-center flex flex-col items-center' : 'text-left mx-0 flex flex-col items-start'}`}>
            
            {/* Badge */}
            <StaggerIn delay={0.1}>
              <div className={`inline-flex items-center gap-3 mb-4 px-4 py-2 rounded-full border border-[#222] bg-black/60 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.6)] ${isCenter ? 'mx-auto' : ''}`}>
                <span style={{ fontFamily: '"Space Grotesk", system-ui', color: '#992024', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em', textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
                  Inteligencia educativa
                </span>
              </div>
            </StaggerIn>
            
            {/* H1 — Animated Title */}
            <div className="relative mb-1">
              <AnimatedTitle 
                animType={currentVideo.textAnim} 
                line1="El mundo" 
                line2=" está cambiando" 
              />
            </div>
            
            {/* H2 */}
            <StaggerIn delay={0.6}>
              <h2
                style={{
                  fontFamily: '"Archivo", system-ui',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: '-0.01em',
                  marginBottom: '2rem',
                  fontSize: '25px',
                  textShadow: '0 4px 20px rgba(0,0,0,0.8)',
                  textAlign: isCenter ? 'center' : 'left',
                }}
              >
                <span style={{ color: 'white' }}>y con el,</span>
                <span style={{ color: '#992024', textShadow: '0 0 20px rgba(153,32,36,0.4), 0 2px 15px rgba(0,0,0,0.8)' }}> las reglas del juego</span>
              </h2>
            </StaggerIn>
            
            {/* CTA Block */}
            <StaggerIn delay={0.8}>
              <div
                style={{
                  marginBottom: '2rem',
                  padding: '0.75rem 1.25rem',
                  background: 'rgba(255,255,255,0.05)',
                  borderColor: '#992024',
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                  borderLeft: isCenter ? 'none' : '4px solid #992024',
                  borderTop: isCenter ? '4px solid #992024' : 'none',
                  maxWidth: isCenter ? 'max-content' : '32rem',
                  margin: isCenter ? '0 auto 2rem' : undefined,
                  textAlign: isCenter ? 'center' : 'left',
                }}
              >
                <p style={{ fontFamily: '"Archivo", system-ui', fontSize: '18px', lineHeight: 1.4, textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 400 }}>
                    {isCenter ? 'Deja de acumular teoría, ' : 'Deja de acumular teoría'}
                  </span>
                  {!isCenter && <br />}
                  <span style={{ color: 'white', fontWeight: 700 }}>
                    Empieza a generar impacto
                  </span>
                </p>
              </div>
            </StaggerIn>
            
            {/* Button */}
            <StaggerIn delay={1.0}>
              <div className={`flex flex-row gap-3 flex-wrap ${isCenter ? 'justify-center' : 'justify-start items-center'}`}>
                <a
                  href="#programas"
                  style={{
                    padding: '0.625rem 1.25rem',
                    background: '#fafafa',
                    color: 'black',
                    fontWeight: 700,
                    fontSize: '1.25rem',
                    borderRadius: '0.5rem',
                    textDecoration: 'none',
                    display: 'inline-block',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.03)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,255,255,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  Ver Programas
                </a>
              </div>
            </StaggerIn>
          </div>
        </div>
      </section>

      {/* Navigation Bottom */}
      <div className="bg-black flex-1 flex items-center justify-center py-8 px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={prevOption}
            className="flex items-center gap-2 px-6 py-3 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white rounded-full transition-colors font-semibold cursor-pointer"
            style={{ fontFamily: '"Archivo", system-ui' }}
          >
            <ChevronLeft className="w-5 h-5" />
            Anterior
          </button>
          <div className="text-white/50 text-sm font-medium w-16 text-center" style={{ fontFamily: '"Archivo", system-ui' }}>
            {currentIndex + 1} / {videos.length}
          </div>
          <button
            onClick={nextOption}
            className="flex items-center gap-2 px-6 py-3 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white rounded-full transition-colors font-semibold cursor-pointer"
            style={{ fontFamily: '"Archivo", system-ui' }}
          >
            Siguiente
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </main>
  );
}
