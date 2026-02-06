import React from 'react';
import { Page } from '../types';

interface NavBarProps {
  setPage: (page: Page) => void;
  currentPage: Page;
}

const NavBar: React.FC<NavBarProps> = ({ setPage, currentPage }) => {
  return (
    <nav className="fixed top-0 w-full h-[90px] z-50 flex items-center border-b border-white/5 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto px-8 flex justify-between items-center w-full">
        <div 
          className="flex items-center gap-3 text-4xl font-bold tracking-widest cursor-pointer font-['Teko']"
          onClick={() => setPage(Page.HOME)}
        >
          <div className="w-5 h-5 bg-[#ff003c] rotate-45"></div>
          NEXUS
        </div>
        
        <div className="hidden md:flex gap-10">
          {[
            { label: 'MATCHES', val: Page.MATCHES },
            { label: 'MEMBERSHIP', val: null },
            { label: 'STADIUM', val: null },
            { label: 'SUPPORT', val: null }
          ].map((item, idx) => (
            <button 
              key={idx}
              onClick={() => item.val && setPage(item.val)}
              className={`relative text-lg font-semibold tracking-widest uppercase transition-colors hover:text-[#ff003c] ${currentPage === item.val ? 'text-[#ff003c]' : 'text-gray-400'}`}
            >
              {item.label}
              {currentPage === item.val && (
                <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-[#ff003c]"></span>
              )}
            </button>
          ))}
        </div>

        <button 
          className="btn hidden md:inline-flex border-none text-black bg-[#ff003c] font-bold text-lg px-6 py-2"
          onClick={() => setPage(Page.MATCHES)}
        >
          GET TICKETS
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
