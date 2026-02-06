import React, { useState } from 'react';
import { Match, SeatSection } from '../types';

interface SeatMapProps {
  match: Match;
  onConfirmSelection: (section: SeatSection, count: number) => void;
  onBack: () => void;
}

const SECTIONS: SeatSection[] = [
  { id: 'N1', name: 'North Stand Lower', price: 45, available: 120, capacity: 500, type: 'Standard' },
  { id: 'N2', name: 'North Stand Upper', price: 35, available: 450, capacity: 800, type: 'Standard' },
  { id: 'E1', name: 'East Premium', price: 85, available: 15, capacity: 200, type: 'Premium' },
  { id: 'W1', name: 'West VIP Box', price: 250, available: 4, capacity: 50, type: 'VIP' },
  { id: 'S1', name: 'South Ultras', price: 25, available: 0, capacity: 600, type: 'Ultra' },
];

const SeatMap: React.FC<SeatMapProps> = ({ match, onConfirmSelection, onBack }) => {
  const [selectedSection, setSelectedSection] = useState<SeatSection | null>(null);
  const [ticketCount, setTicketCount] = useState(1);

  return (
    <section className="min-h-screen bg-[#050505] py-32 relative overflow-hidden">
      {/* Background Neural Grid Effect */}
      <div className="absolute inset-0 z-0 opacity-20" style={{ 
          backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', 
          backgroundSize: '30px 30px' 
      }}></div>

      <div className="container mx-auto px-8 relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* LEFT: VISUAL MAP */}
        <div className="lg:col-span-2 relative h-[600px] bg-[#0a0a0a] border border-[#222] rounded-lg p-8 flex items-center justify-center overflow-hidden">
           {/* PITCH */}
           <div className="w-[60%] h-[70%] bg-[#1a1a1a] border-2 border-white/10 relative flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <div className="w-full h-[1px] bg-white/10 absolute"></div>
              <div className="h-full w-[1px] bg-white/10 absolute"></div>
              <div className="w-24 h-24 rounded-full border border-white/10"></div>
              <div className="absolute text-white/5 font-['Teko'] text-9xl tracking-widest rotate-45 pointer-events-none">PITCH</div>
           </div>

           {/* SECTIONS */}
           {/* North */}
           <div 
             onClick={() => setSelectedSection(SECTIONS[0])}
             className={`absolute top-4 left-1/2 -translate-x-1/2 w-[60%] h-[12%] bg-[#111] border border-[#333] cursor-pointer hover:bg-[#ff003c]/20 hover:border-[#ff003c] transition-all flex items-center justify-center ${selectedSection?.id === 'N1' ? 'bg-[#ff003c]/30 border-[#ff003c]' : ''}`}
           >
             <span className="text-xs font-mono tracking-widest">NORTH STAND</span>
           </div>
           
           {/* South */}
           <div 
             className={`absolute bottom-4 left-1/2 -translate-x-1/2 w-[60%] h-[12%] bg-[#111] border border-[#333] flex items-center justify-center opacity-50 cursor-not-allowed`}
           >
             <span className="text-xs font-mono tracking-widest text-red-500">SOLD OUT (SOUTH)</span>
           </div>

           {/* West */}
           <div 
             onClick={() => setSelectedSection(SECTIONS[3])}
             className={`absolute left-4 top-1/2 -translate-y-1/2 w-[15%] h-[60%] bg-[#111] border border-[#333] cursor-pointer hover:bg-[#ff003c]/20 hover:border-[#ff003c] transition-all flex items-center justify-center flex-col ${selectedSection?.id === 'W1' ? 'bg-[#ff003c]/30 border-[#ff003c]' : ''}`}
           >
             <span className="text-xs font-mono tracking-widest writing-vertical rotate-180">VIP BOX</span>
           </div>

           {/* East */}
           <div 
             onClick={() => setSelectedSection(SECTIONS[2])}
             className={`absolute right-4 top-1/2 -translate-y-1/2 w-[15%] h-[60%] bg-[#111] border border-[#333] cursor-pointer hover:bg-[#ff003c]/20 hover:border-[#ff003c] transition-all flex items-center justify-center flex-col ${selectedSection?.id === 'E1' ? 'bg-[#ff003c]/30 border-[#ff003c]' : ''}`}
           >
             <span className="text-xs font-mono tracking-widest writing-vertical">PREMIUM</span>
           </div>
        </div>

        {/* RIGHT: DETAILS PANEL */}
        <div className="flex flex-col justify-center">
            <button onClick={onBack} className="text-gray-500 hover:text-white mb-8 flex items-center gap-2">
                &larr; BACK TO FIXTURES
            </button>
            
            <h2 className="text-4xl mb-2 text-white">{match.homeTeam} vs {match.awayTeam}</h2>
            <p className="text-[#888] mb-8 font-mono">{match.date} @ {match.venue}</p>

            <div className="bg-[#111] border border-[#333] p-6 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#ff003c]"></div>
                {selectedSection ? (
                    <>
                        <h3 className="text-3xl text-white mb-2">{selectedSection.name}</h3>
                        <p className="text-[#ff003c] text-xl font-bold mb-4">€{selectedSection.price} <span className="text-xs text-gray-500 font-normal">/ ticket</span></p>
                        <p className="text-sm text-gray-400 mb-6 font-mono">{selectedSection.available} seats remaining in this sector.</p>
                        
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-gray-400">QUANTITY:</span>
                            <button onClick={() => setTicketCount(Math.max(1, ticketCount - 1))} className="w-8 h-8 border border-[#333] flex items-center justify-center hover:bg-white hover:text-black">-</button>
                            <span className="text-2xl font-['Teko'] w-8 text-center">{ticketCount}</span>
                            <button onClick={() => setTicketCount(Math.min(10, ticketCount + 1))} className="w-8 h-8 border border-[#333] flex items-center justify-center hover:bg-white hover:text-black">+</button>
                        </div>

                        <div className="border-t border-dashed border-[#333] py-4 mb-4">
                            <div className="flex justify-between text-lg">
                                <span>TOTAL</span>
                                <span className="font-bold text-[#ff003c]">€{selectedSection.price * ticketCount}</span>
                            </div>
                        </div>

                        <button onClick={() => onConfirmSelection(selectedSection, ticketCount)} className="btn w-full">PROCEED TO CHECKOUT</button>
                    </>
                ) : (
                    <div className="text-center py-10">
                        <p className="text-gray-500 animate-pulse">SELECT A SECTOR ON THE MAP</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </section>
  );
};

export default SeatMap;
