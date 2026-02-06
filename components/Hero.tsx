import React, { useEffect, useRef } from 'react';
import { Page } from '../types';
import { gsap } from 'gsap';

interface HeroProps {
  setPage: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ setPage }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Basic entrance animation
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.2
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <header ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-[90px] pb-20 bg-[#030303] z-[2]">
      {/* 3D ELEMENT */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 perspective-[1200px] pointer-events-none z-10 scale-75 md:scale-100">
        <div className="monolith-wrapper relative w-[160px] h-[420px]">
           {/* FRONT */}
           <div className="absolute w-[160px] h-[420px] bg-black/95 border-2 border-[#ff003c] shadow-[inset_0_0_30px_rgba(255,0,60,0.1)] flex flex-col items-center justify-center translate-z-[80px] backdrop-blur-sm overflow-hidden">
              <div className="text-center w-full px-5">
                 <span className="block text-xs tracking-[2px] text-white mb-2">NEXT MATCH</span>
                 <span className="block text-5xl font-['Teko'] font-bold leading-none">VS</span>
                 <div className="w-2.5 h-2.5 bg-[#ff003c] rounded-full mx-auto my-5 shadow-[0_0_10px_#ff003c] animate-pulse"></div>
                 <span className="block text-xs tracking-[2px] text-white">LIVE</span>
              </div>
           </div>
           {/* BACK */}
           <div className="absolute w-[160px] h-[420px] bg-black/95 border-2 border-[#ff003c] shadow-[inset_0_0_30px_rgba(255,0,60,0.1)] flex flex-col items-center justify-center rotate-y-180 translate-z-[80px] backdrop-blur-sm">
             <div className="text-center">
               <span className="text-4xl">⚽</span>
               <span className="block text-xl font-bold mt-2 font-['Teko']">NEXUS</span>
             </div>
           </div>
           {/* RIGHT */}
           <div className="absolute w-[160px] h-[420px] bg-black/95 border-2 border-[#ff003c] shadow-[inset_0_0_30px_rgba(255,0,60,0.1)] flex flex-col items-center justify-center rotate-y-90 translate-z-[80px] backdrop-blur-sm">
              <div className="rotate-90">
                 <span className="block text-xs tracking-[2px] text-center mb-2">SEAT AVAIL</span>
                 <div className="flex gap-1 h-[100px] items-end">
                   {[40, 80, 60, 90, 50].map((h, i) => (
                     <div key={i} className="w-2 bg-[#ff003c]/50" style={{ height: `${h}%` }}></div>
                   ))}
                 </div>
              </div>
           </div>
           {/* LEFT */}
           <div className="absolute w-[160px] h-[420px] bg-black/95 border-2 border-[#ff003c] shadow-[inset_0_0_30px_rgba(255,0,60,0.1)] flex flex-col items-center justify-center rotate-y-[-90deg] translate-z-[80px] backdrop-blur-sm">
              <div className="grid grid-cols-4 gap-1.5 w-4/5">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className={`w-full aspect-square border border-[#444] ${i % 3 === 0 ? 'bg-[#ff003c] shadow-[0_0_5px_#ff003c]' : 'bg-[#333]'}`}></div>
                ))}
              </div>
           </div>
        </div>
      </div>

      <div className="relative z-20 text-center flex flex-col items-center mt-[-50px]">
        <h1 ref={titleRef} className="text-[clamp(4rem,10vw,11rem)] leading-[0.85] tracking-[-0.02em] text-transparent [-webkit-text-stroke:2px_var(--text)] mb-8">
          <span>FUTURE</span>
          <span className="block text-[#e0e0e0] [-webkit-text-stroke:0] drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">MATCHDAY</span>
          <span>ACCESS</span>
        </h1>
        <p className="max-w-[550px] mx-auto text-[#888] bg-[#050505]/85 border border-white/10 px-6 py-4 backdrop-blur-md mb-8">
          The absolute standard for decentralized ticketing. Zero fake tickets. Instant transfer. Pure passion.
        </p>
        <div className="flex gap-4">
          <button onClick={() => setPage(Page.MATCHES)} className="btn">
            Find Matches
          </button>
          <button className="btn !border-[#444] !text-[#888] hover:!text-white">
            Season Pass
          </button>
        </div>
      </div>
    </header>
  );
};

export default Hero;
