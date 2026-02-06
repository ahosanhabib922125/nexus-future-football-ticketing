import React, { useEffect, useRef, useState } from 'react';
import { Match, Page } from '../types';
import { getMatchInsight } from '../services/geminiService';

interface MatchesProps {
  onSelectMatch: (match: Match) => void;
}

const MATCH_DATA: Match[] = [
  { id: '1', homeTeam: 'Neon City FC', awayTeam: 'Cyber United', date: '2025-10-12', venue: 'The Obelisk Arena', priceStart: 45, category: 'League', image: 'https://picsum.photos/800/600?random=1' },
  { id: '2', homeTeam: 'Orbital Strikers', awayTeam: 'Void Walkers', date: '2025-10-15', venue: 'Sector 7 Stadium', priceStart: 60, category: 'Cup', image: 'https://picsum.photos/800/600?random=2' },
  { id: '3', homeTeam: 'Quantum Rovers', awayTeam: 'Mecha City', date: '2025-10-19', venue: 'Zero Point Field', priceStart: 35, category: 'Friendly', image: 'https://picsum.photos/800/600?random=3' },
  { id: '4', homeTeam: 'Synthwave Utd', awayTeam: 'Dark Matter CF', date: '2025-10-24', venue: 'The Grid', priceStart: 80, category: 'League', image: 'https://picsum.photos/800/600?random=4' },
  { id: '5', homeTeam: 'Solar Flares', awayTeam: 'Lunar Eclipses', date: '2025-10-28', venue: 'Helios Dome', priceStart: 55, category: 'League', image: 'https://picsum.photos/800/600?random=5' },
  { id: '6', homeTeam: 'Binary Bears', awayTeam: 'Code Breakers', date: '2025-11-02', venue: 'Silicon Park', priceStart: 40, category: 'League', image: 'https://picsum.photos/800/600?random=6' },
];

const Matches: React.FC<MatchesProps> = ({ onSelectMatch }) => {
  const [insights, setInsights] = useState<Record<string, string>>({});

  useEffect(() => {
    // Interactive card effect logic for mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      const cards = document.getElementsByClassName("tech-card");
      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        (card as HTMLElement).style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        (card as HTMLElement).style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      }
    };
    document.getElementById('matches-grid')?.addEventListener('mousemove', handleMouseMove);
    return () => document.getElementById('matches-grid')?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const loadInsight = async (match: Match) => {
      if (insights[match.id]) return;
      const text = await getMatchInsight(`${match.homeTeam} vs ${match.awayTeam}`);
      setInsights(prev => ({ ...prev, [match.id]: text }));
  }

  return (
    <section className="py-32 bg-[#030303] relative z-[2] min-h-screen" id="matches-grid">
      <div className="container mx-auto px-8">
        <h2 className="text-[5rem] mb-20 border-l-[8px] border-[#ff003c] pl-8 leading-none">UPCOMING FIXTURES</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MATCH_DATA.map((match) => (
            <div 
              key={match.id} 
              className="tech-card p-8 flex flex-col justify-between min-h-[450px] cursor-pointer group transition-transform duration-300 hover:-translate-y-2"
              onClick={() => onSelectMatch(match)}
              onMouseEnter={() => loadInsight(match)}
            >
              {/* Image Overlay */}
              <div className="absolute inset-0 z-[-1] opacity-20 group-hover:opacity-40 transition-opacity">
                 <img src={match.image} alt="stadium" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>

              <div>
                <div className="w-[60px] h-[60px] bg-[#111] mb-8 border border-white/10 flex items-center justify-center text-[#ff003c] text-2xl font-bold font-['Teko'] relative z-[2]">
                  {match.id.padStart(2, '0')}
                </div>
                
                <h3 className="text-[2.5rem] leading-tight mb-2 relative z-[2] group-hover:text-white text-gray-200">
                  {match.homeTeam} <span className="text-[#ff003c]">VS</span><br/>{match.awayTeam}
                </h3>
                
                <p className="relative z-[2] text-lg text-gray-400 mb-4 font-bold tracking-widest uppercase">
                  {match.date} // {match.venue}
                </p>

                <div className="relative z-[2] min-h-[60px]">
                    {insights[match.id] ? (
                        <p className="text-sm text-[#ff003c] animate-pulse font-mono border-l-2 border-[#ff003c] pl-3">
                            &gt; {insights[match.id]}
                        </p>
                    ) : (
                        <p className="text-sm text-gray-600 font-mono">
                            &gt; HOVER FOR TACTICAL INSIGHT...
                        </p>
                    )}
                </div>
              </div>

              <div className="relative z-[2] flex justify-between items-end border-t border-white/10 pt-4">
                 <div>
                    <span className="block text-xs text-gray-500 uppercase tracking-widest">Starting From</span>
                    <span className="text-3xl font-['Teko'] font-bold text-white">€{match.priceStart}</span>
                 </div>
                 <button className="btn !px-6 !py-2 !text-lg">SELECT</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Matches;
