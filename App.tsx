import React, { useState } from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Matches from './components/Matches';
import SeatMap from './components/SeatMap';
import TerminalCheckout from './components/TerminalCheckout';
import TicketView from './components/TicketView';
import { Page, Match, SeatSection } from './types';
import { getAssistantResponse } from './services/geminiService';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [selectedSection, setSelectedSection] = useState<SeatSection | null>(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatQuery, setChatQuery] = useState("");
  const [chatLog, setChatLog] = useState<{sender: 'user' | 'ai', text: string}[]>([
      { sender: 'ai', text: 'NEXUS-7 Online. How can I assist with your matchday experience?' }
  ]);
  const [chatLoading, setChatLoading] = useState(false);

  const handleSelectMatch = (match: Match) => {
    setSelectedMatch(match);
    setCurrentPage(Page.DETAILS);
  };

  const handleSeatConfirm = (section: SeatSection, count: number) => {
    setSelectedSection(section);
    setTicketCount(count);
    setCurrentPage(Page.CHECKOUT);
  };

  const handleBookingComplete = () => {
    setCurrentPage(Page.TICKET);
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!chatQuery.trim()) return;
      
      const newLog = [...chatLog, { sender: 'user' as const, text: chatQuery }];
      setChatLog(newLog);
      setChatQuery("");
      setChatLoading(true);

      const response = await getAssistantResponse(chatQuery);
      setChatLog([...newLog, { sender: 'ai', text: response }]);
      setChatLoading(false);
  }

  return (
    <div className="text-white min-h-screen font-['Rajdhani'] selection:bg-[#ff003c] selection:text-white">
      {/* Noise Overlay from styles */}
      <div className="noise-overlay"></div>

      <NavBar setPage={setCurrentPage} currentPage={currentPage} />

      <main>
        {currentPage === Page.HOME && <Hero setPage={setCurrentPage} />}
        
        {(currentPage === Page.MATCHES || currentPage === Page.HOME) && (
             <div id="matches-section">
                <div className="stream-bar">
                    <div className="stream-track">
                        // LIVE STATUS: TICKETS SELLING FAST // SECTOR 7 SOLD OUT // CHAMPIONS LEAGUE FINAL ALLOCATION LOW // NEXUS SYSTEM OPTIMAL // SECURE YOUR SEAT NOW //
                    </div>
                </div>
                <Matches onSelectMatch={handleSelectMatch} />
             </div>
        )}

        {currentPage === Page.DETAILS && selectedMatch && (
          <SeatMap 
            match={selectedMatch} 
            onConfirmSelection={handleSeatConfirm} 
            onBack={() => setCurrentPage(Page.MATCHES)} 
          />
        )}

        {currentPage === Page.CHECKOUT && selectedMatch && selectedSection && (
          <TerminalCheckout 
            match={selectedMatch}
            section={selectedSection}
            count={ticketCount}
            onComplete={handleBookingComplete}
            onCancel={() => setCurrentPage(Page.DETAILS)}
          />
        )}

        {currentPage === Page.TICKET && selectedMatch && selectedSection && (
            <TicketView 
                match={selectedMatch}
                section={selectedSection}
                count={ticketCount}
                onHome={() => setCurrentPage(Page.HOME)}
            />
        )}
      </main>

      {/* AI ASSISTANT WIDGET */}
      <div className="fixed bottom-8 right-8 z-[100]">
          {!isChatOpen ? (
              <button 
                onClick={() => setIsChatOpen(true)}
                className="w-16 h-16 bg-[#ff003c] rounded-full shadow-[0_0_20px_#ff003c] flex items-center justify-center hover:scale-110 transition-transform"
              >
                  <span className="text-3xl">🤖</span>
              </button>
          ) : (
              <div className="w-[350px] bg-[#0a0a0a] border border-[#333] shadow-2xl rounded-lg overflow-hidden flex flex-col h-[400px]">
                  <div className="bg-[#111] p-3 flex justify-between items-center border-b border-[#333]">
                      <span className="font-['Teko'] text-xl tracking-wider text-white">NEXUS AI ASSISTANT</span>
                      <button onClick={() => setIsChatOpen(false)} className="text-gray-500 hover:text-white">✕</button>
                  </div>
                  <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-black/50">
                      {chatLog.map((msg, i) => (
                          <div key={i} className={`p-2 rounded text-sm max-w-[80%] ${msg.sender === 'user' ? 'bg-[#333] ml-auto text-white' : 'bg-[#ff003c]/20 border border-[#ff003c]/30 text-gray-200 mr-auto'}`}>
                              {msg.text}
                          </div>
                      ))}
                      {chatLoading && <div className="text-xs text-[#ff003c] animate-pulse">Computing...</div>}
                  </div>
                  <form onSubmit={handleChatSubmit} className="p-2 border-t border-[#333] flex">
                      <input 
                        className="flex-1 bg-transparent outline-none text-white text-sm px-2"
                        placeholder="Ask about tickets or teams..."
                        value={chatQuery}
                        onChange={(e) => setChatQuery(e.target.value)}
                      />
                      <button type="submit" className="text-[#ff003c] font-bold text-sm px-2">&gt;</button>
                  </form>
              </div>
          )}
      </div>

      <footer className="bg-black py-20 border-t border-[#222]">
          <div className="container mx-auto px-8 flex flex-col items-center">
              <h2 className="text-[15vw] leading-none text-transparent [-webkit-text-stroke:2px_#222] font-['Teko'] select-none">NEXUS</h2>
              <div className="flex gap-8 text-gray-500 mt-8 font-mono text-sm">
                  <a href="#" className="hover:text-[#ff003c]">TERMS</a>
                  <a href="#" className="hover:text-[#ff003c]">PRIVACY</a>
                  <a href="#" className="hover:text-[#ff003c]">SYSTEM STATUS</a>
              </div>
              <p className="text-gray-700 mt-8 text-xs">© 2025 NEXUS TICKETING SYSTEMS. ALL RIGHTS RESERVED.</p>
          </div>
      </footer>
    </div>
  );
};

export default App;
