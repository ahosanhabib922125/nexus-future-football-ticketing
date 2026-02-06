import React from 'react';
import { Match, SeatSection } from '../types';

interface TicketViewProps {
  match: Match;
  section: SeatSection;
  count: number;
  onHome: () => void;
}

const TicketView: React.FC<TicketViewProps> = ({ match, section, count, onHome }) => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-[#030303] relative p-4">
       <div className="absolute inset-0 overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ff003c] opacity-5 blur-[150px] rounded-full"></div>
       </div>

       <h2 className="text-4xl text-white mb-8 relative z-10">ACCESS GRANTED</h2>

       <div className="relative z-10 bg-[#0a0a0a] border border-[#333] p-8 w-full max-w-md rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.5)]">
           <div className="border-b border-dashed border-[#333] pb-6 mb-6">
               <div className="flex justify-between items-start mb-4">
                   <h3 className="text-3xl font-['Teko'] text-white">{match.homeTeam}</h3>
                   <span className="text-[#ff003c] font-bold">VS</span>
                   <h3 className="text-3xl font-['Teko'] text-white text-right">{match.awayTeam}</h3>
               </div>
               <p className="text-center text-gray-400 font-mono text-sm">{match.date} | {match.venue}</p>
           </div>

           <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="bg-[#111] p-3 rounded">
                   <span className="block text-xs text-gray-500 uppercase">Section</span>
                   <span className="text-xl text-white font-bold">{section.id}</span>
               </div>
               <div className="bg-[#111] p-3 rounded">
                   <span className="block text-xs text-gray-500 uppercase">Seats</span>
                   <span className="text-xl text-white font-bold">Auto-Assign x{count}</span>
               </div>
               <div className="bg-[#111] p-3 rounded col-span-2">
                   <span className="block text-xs text-gray-500 uppercase">Entry Gate</span>
                   <span className="text-xl text-white font-bold">NORTH GATE 4</span>
               </div>
           </div>

           <div className="flex justify-center mb-6">
               <div className="w-48 h-48 bg-white p-2 rounded">
                   <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=NEXUS-${match.id}-${Date.now()}`} alt="QR" className="w-full h-full" />
               </div>
           </div>

           <p className="text-center text-xs text-gray-600 font-mono mb-6">SCAN THIS CODE AT THE TURNSTILE. DO NOT SHARE.</p>

           <button onClick={onHome} className="btn w-full">RETURN TO HUB</button>
       </div>
    </section>
  );
};

export default TicketView;
