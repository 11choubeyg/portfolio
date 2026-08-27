import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  GraduationCap, 
  BookOpen, 
  Code2, 
  Briefcase, 
  Trophy, 
  Globe 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { id: 'school', title: 'Schooling', desc: 'Where it all started. Building the foundations.', icon: BookOpen },
  { id: 'college', title: 'College', desc: 'Deep diving into Computer Science and Engineering.', icon: GraduationCap },
  { id: 'skills', title: 'Skills', desc: 'Mastering React, GSAP, Tailwind, and full-stack magic.', icon: Code2 },
  { id: 'projects', title: 'Projects', desc: 'Building things that live on the web.', icon: Briefcase },
  { id: 'leetcode', title: 'Leetcode', desc: 'Grinding algorithms, optimizing the mind.', icon: Trophy },
  { id: 'socials', title: 'Socials', desc: 'Let\'s connect and build the future.', icon: Globe },
];

export default function App() {
  const containerRef = useRef(null);
  const groundRef = useRef(null);
  const characterRef = useRef(null);
  const characterBobRef = useRef(null);
  const headTextRef = useRef(null);
  const faceRef = useRef(null);
  const leftLegRef = useRef(null);
  const rightLegRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightArmRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // 1. Zoom out animation from inside the head
      const zoomTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: '+=800',
          scrub: 1,
          pin: true
        }
      });

      zoomTl.fromTo(characterRef.current, 
        { scale: 35, y: '30vh', transformOrigin: "50% 16%" }, // Focus scale precisely on the head (cy=20, height=120, so 20/120 = 16.6%)
        { scale: 1, y: 0, transformOrigin: "50% 16%", ease: 'power2.inOut', duration: 1 }
      );
      
      zoomTl.to(headTextRef.current, { opacity: 0, duration: 0.1 }, 0);
      zoomTl.to(faceRef.current, { opacity: 1, duration: 0.1 }, 0.9);


      // 2. Character Follows the Curve
      const roadTl = gsap.timeline({
        scrollTrigger: {
          trigger: groundRef.current,
          start: 'top 50%',
          end: 'bottom 50%',
          scrub: 1,
        }
      });
      
      roadTl.to(characterRef.current, { x: '5.5vw', duration: 250/4000, ease: 'sine.inOut' })
            .to(characterRef.current, { x: '-5.5vw', duration: 500/4000, ease: 'sine.inOut' })
            .to(characterRef.current, { x: '0vw', duration: 250/4000, ease: 'sine.inOut' })
            .to(characterRef.current, { x: '8vw', duration: 300/4000, ease: 'sine.inOut' })
            .to(characterRef.current, { x: '-8vw', duration: 600/4000, ease: 'sine.inOut' })
            .to(characterRef.current, { x: '0vw', duration: 300/4000, ease: 'sine.inOut' })
            .to(characterRef.current, { x: '5.5vw', duration: 300/4000, ease: 'sine.inOut' })
            .to(characterRef.current, { x: '-5.5vw', duration: 600/4000, ease: 'sine.inOut' })
            .to(characterRef.current, { x: '0vw', duration: 300/4000, ease: 'sine.inOut' })
            .to(characterRef.current, { x: '8vw', duration: 300/4000, ease: 'sine.inOut' })
            .to(characterRef.current, { x: '0vw', duration: 300/4000, ease: 'sine.inOut' });

      // 3. Animate milestones on enter
      gsap.utils.toArray('.milestone-card').forEach((card, i) => {
        gsap.from(card, {
          y: 100,
          opacity: 0,
          rotation: i % 2 === 0 ? -10 : 10,
          scale: 0.7,
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            end: 'top 50%',
            scrub: 1,
          }
        });
      });
      // 4. Fade out character at footer
      gsap.to(characterRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: '.footer-section',
          start: 'top 60%',
          end: 'top 40%',
          scrub: 1
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full min-h-[500vh] bg-[#fdfbf7] text-[#3d3832] font-caveat overflow-hidden">
      
      {/* SVG Filters for Crayon Effect */}
      <svg className="fixed pointer-events-none w-0 h-0">
        <defs>
          <filter id="crayon">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="paper-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="1 0 0 0 0, 0 1 0 0 0, 0 0 1 0 0, 0 0 0 0.05 0" />
          </filter>
        </defs>
      </svg>

      {/* Global Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-40 mix-blend-multiply" style={{ filter: 'url(#paper-noise)' }}></div>

      {/* Hero Section (Content moved into character's head) */}
      <div className="hero-section h-screen relative z-10 pointer-events-none"></div>

      {/* Fixed Background (Sky, Mountains, Sun) */}
      <div className="fixed top-0 left-0 w-full h-[50vh] z-0 pointer-events-none">
        <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1000 500" filter="url(#crayon)">
          {/* Sky */}
          <rect width="1000" height="500" fill="#aee6ff" />
          
          {/* Sun */}
          <g transform="translate(500, 250)">
            <line x1="-80" y1="-50" x2="-120" y2="-80" stroke="#000" strokeWidth="6" strokeLinecap="round" />
            <line x1="0" y1="-90" x2="0" y2="-130" stroke="#000" strokeWidth="6" strokeLinecap="round" />
            <line x1="80" y1="-50" x2="120" y2="-80" stroke="#000" strokeWidth="6" strokeLinecap="round" />
            <circle cx="0" cy="0" r="70" fill="#ffdd00" stroke="#000" strokeWidth="6" />
          </g>

          {/* Mountains */}
          <path d="M -100,500 L 250,150 L 550,500 Z" fill="#00a8cc" stroke="#000" strokeWidth="8" strokeLinejoin="round" />
          <path d="M 400,500 L 700,100 L 1100,500 Z" fill="#00a8cc" stroke="#000" strokeWidth="8" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Scrolling Ground & Winding Road */}
      <div ref={groundRef} className="absolute top-[40vh] left-0 w-full h-[calc(100%-40vh)] bg-[#66cc33] z-0 border-t-8 border-black">
        
        {/* Continuous Winding Road/River spanning the height */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 4000" filter="url(#crayon)">
            {/* The Road */}
            <path 
              d="M 500,0 C 700,300 200,600 500,1000 C 800,1400 300,1800 500,2200 C 700,2600 200,3000 500,3400 C 800,3800 500,4000 500,4000" 
              stroke="#dcdcdc" 
              strokeWidth="120" 
              fill="none" 
            />
            {/* Road borders */}
            <path 
              d="M 500,0 C 700,300 200,600 500,1000 C 800,1400 300,1800 500,2200 C 700,2600 200,3000 500,3400 C 800,3800 500,4000 500,4000" 
              stroke="#000" 
              strokeWidth="12" 
              fill="none" 
              transform="translate(-60, 0)"
            />
            <path 
              d="M 500,0 C 700,300 200,600 500,1000 C 800,1400 300,1800 500,2200 C 700,2600 200,3000 500,3400 C 800,3800 500,4000 500,4000" 
              stroke="#000" 
              strokeWidth="12" 
              fill="none" 
              transform="translate(60, 0)"
            />

            {/* Trees scattered around */}
            <g transform="translate(200, 200)">
              <rect x="-10" y="0" width="20" height="60" fill="#8B4513" stroke="#000" strokeWidth="6" />
              <circle cx="0" cy="-30" r="50" fill="#228B22" stroke="#000" strokeWidth="6" />
              <circle cx="-30" cy="-10" r="40" fill="#228B22" stroke="#000" strokeWidth="6" />
              <circle cx="30" cy="-10" r="40" fill="#228B22" stroke="#000" strokeWidth="6" />
            </g>

            <g transform="translate(800, 800)">
              <rect x="-10" y="0" width="20" height="60" fill="#8B4513" stroke="#000" strokeWidth="6" />
              <circle cx="0" cy="-30" r="50" fill="#228B22" stroke="#000" strokeWidth="6" />
            </g>

            <g transform="translate(150, 1600)">
              <rect x="-10" y="0" width="20" height="60" fill="#8B4513" stroke="#000" strokeWidth="6" />
              <circle cx="0" cy="-30" r="60" fill="#228B22" stroke="#000" strokeWidth="6" />
            </g>

            {/* A small house */}
            <g transform="translate(850, 2000)">
              <rect x="-60" y="-40" width="120" height="80" fill="#ffdd00" stroke="#000" strokeWidth="6" />
              <polygon points="-80,-40 0,-100 80,-40" fill="#ff3333" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
              <rect x="-20" y="0" width="40" height="40" fill="#8B4513" stroke="#000" strokeWidth="6" />
              <rect x="30" y="-20" width="20" height="20" fill="#aee6ff" stroke="#000" strokeWidth="6" />
            </g>

            <g transform="translate(800, 3200)">
              <rect x="-10" y="0" width="20" height="60" fill="#8B4513" stroke="#000" strokeWidth="6" />
              <circle cx="0" cy="-30" r="50" fill="#228B22" stroke="#000" strokeWidth="6" />
            </g>
          </svg>
        </div>
      </div>

      {/* Fixed Character */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
        <div ref={characterRef} className="relative flex items-center justify-center">
          <div ref={characterBobRef}>
            {/* Character SVG - No filter to prevent massive distortion when zoomed */}
            <svg width="80" height="120" viewBox="0 0 80 120" className="text-black drop-shadow-xl overflow-visible scale-75 md:scale-100 origin-top">
              
              {/* Head */}
              <circle cx="40" cy="20" r="15" stroke="currentColor" strokeWidth="6" fill="#fff" />
              
              {/* The text inside the head, scales inversely or stays fixed to look right inside the huge head */}
              <text ref={headTextRef} x="40" y="18" textAnchor="middle" fill="#000" fontSize="3" fontWeight="bold">
                <tspan x="40" dy="0">Vansh</tspan>
                <tspan x="40" dy="3.5">Choubey</tspan>
              </text>
              
              {/* Face/Eyes (visible only when zoomed out) */}
              <g ref={faceRef} className="opacity-0">
                <circle cx="34" cy="17" r="1.5" fill="#000" />
                <circle cx="46" cy="17" r="1.5" fill="#000" />
                <path d="M 35,25 Q 40,30 45,25" stroke="#000" strokeWidth="1.5" fill="none" />
              </g>
              
              {/* Body */}
              <line x1="40" y1="35" x2="40" y2="80" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              
              {/* Left Arm */}
              <line ref={leftArmRef} x1="40" y1="45" x2="20" y2="65" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              {/* Right Arm */}
              <line ref={rightArmRef} x1="40" y1="45" x2="60" y2="65" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              
              {/* Left Leg */}
              <line ref={leftLegRef} x1="40" y1="80" x2="25" y2="115" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              {/* Right Leg */}
              <line ref={rightLegRef} x1="40" y1="80" x2="55" y2="115" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* Milestones Container */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 pb-64 pt-32">
        {milestones.map((ms, i) => {
          const isLeft = i % 2 === 0;
          return (
            <div 
              key={ms.id} 
              className={`milestone-card min-h-screen flex items-center ${isLeft ? 'justify-start' : 'justify-end'}`}
            >
              <div 
                className={`w-full md:w-5/12 bg-white p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)] relative`}
                style={{ filter: 'url(#crayon)' }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-[#ffdd00] rounded-full border-4 border-black">
                    <ms.icon size={32} strokeWidth={3} color="#000" />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-black">{ms.title}</h2>
                </div>
                <p className="text-2xl text-black leading-relaxed font-outfit font-semibold">
                  {ms.desc}
                </p>
                
                {/* Link Placeholder */}
                <div className="mt-8">
                  <a href={`#${ms.id}`} className="inline-block px-6 py-3 bg-white border-4 border-black text-black font-bold text-xl rounded-2xl hover:bg-black hover:text-white transition-colors cursor-pointer shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-y-1 hover:translate-x-1">
                    View Details
                  </a>
                </div>
                
                {/* Decorative element */}
                <div className="mt-8 flex gap-2">
                  {[1,2,3].map((n, idx) => (
                    <div key={n} className={`w-4 h-4 rounded-full border-4 border-black ${idx === 0 ? 'bg-[#ff3333]' : idx === 1 ? 'bg-[#00a8cc]' : 'bg-[#66cc33]'}`}></div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer / End of Road */}
      <div className="footer-section min-h-screen flex items-center justify-center relative z-10 text-center px-4">
        <div style={{ filter: 'url(#crayon)' }}>
          <h2 className="text-6xl font-bold mb-6">Thanks for joining the journey!</h2>
          <button className="text-3xl bg-[#3d3832] text-[#fdfbf7] px-8 py-4 rounded-2xl hover:scale-105 transition-transform font-caveat pointer-events-auto">
            Contact Me
          </button>
        </div>
      </div>
    </div>
  );
}
