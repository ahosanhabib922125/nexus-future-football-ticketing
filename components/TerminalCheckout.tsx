import React, { useState, useEffect } from 'react';
import { Match, SeatSection } from '../types';

interface CheckoutProps {
  match: Match;
  section: SeatSection;
  count: number;
  onComplete: () => void;
  onCancel: () => void;
}

const TerminalCheckout: React.FC<CheckoutProps> = ({ match, section, count, onComplete, onCancel }) => {
  const [step, setStep] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [inputVal, setInputVal] = useState('');
  
  // Simulated steps
  const total = section.price * count;

  useEffect(() => {
    // Auto-advance simulation for effect
    if (step === 3) {
        const timer = setTimeout(() => {
             setStep(4);
             setTimeout(onComplete, 2000);
        }, 3000);
        return () => clearTimeout(timer);
    }
  }, [step, onComplete]);

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if(step === 0) setStep(1); // Name entered
      else if(step === 1) setStep(2); // Email entered
      else if(step === 2) { setProcessing(true); setTimeout(() => { setProcessing(false); setStep(3); }, 1500); } // Payment
      setInputVal('');
  }

  return (
    <section className="fixed inset-0 z-50 bg-[#030303]/95 backdrop-blur-xl flex items-center justify-center p-4">
       <div className="w-full max-w-[800px] bg-[#0a0a0a] border border-[#333] shadow-[0_0_100px_rgba(0,0,0,0.8)] relative overflow-hidden font-mono text-sm md:text-base">
          {/* Terminal Header */}
          <div className="bg-[#111] p-3 flex gap-2 border-b border-[#333]">
             <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
             <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
             <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
             <span className="ml-4 text-[#666]">secure_payment_gateway_v2.0.exe</span>
          </div>

          <div className="p-8 h-[500px] overflow-y-auto flex flex-col relative">
             <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_2px,rgba(255,0,60,0.03)_3px)] pointer-events-none"></div>
             
             <div className="mb-4">
                 <span className="text-[#ff003c]">root@nexus:~$</span> ./init_transaction --match="{match.id}"
                 <br/>
                 <span className="text-gray-500">Initializing secure handshake... [OK]</span>
                 <br/>
                 <span className="text-gray-500">Allocating {count} seats in {section.name}... [OK]</span>
                 <br/>
                 <span className="text-white">TOTAL DUE: €{total}.00</span>
             </div>

             {step >= 1 && (
                 <div className="mb-4">
                     <span className="text-[#ff003c]">root@nexus:~$</span> input_user_data
                     <br/>
                     <span className="text-green-500">&gt; User identified.</span>
                 </div>
             )}

             {step >= 2 && (
                 <div className="mb-4">
                     <span className="text-[#ff003c]">root@nexus:~$</span> verify_contact
                     <br/>
                     <span className="text-green-500">&gt; Contact method verified.</span>
                 </div>
             )}
             
             {step === 3 && (
                 <div className="mb-4">
                     <span className="text-[#ff003c]">root@nexus:~$</span> process_payment --card="****-****-****-4242"
                     <br/>
                     <span className="text-yellow-500 animate-pulse">Communicating with banking node...</span>
                 </div>
             )}

             {step === 4 && (
                 <div className="mb-4">
                     <span className="text-[#ff003c]">root@nexus:~$</span> transaction_status
                     <br/>
                     <span className="text-green-500 font-bold">SUCCESS. TICKET GENERATED.</span>
                 </div>
             )}

             {/* Input Area */}
             <div className="mt-auto pt-4 border-t border-[#333]">
                <form onSubmit={handleSubmit} className="flex gap-2 items-center">
                    <span className="text-[#ff003c]">
                        {step === 0 ? 'Enter Full Name:' : 
                         step === 1 ? 'Enter Email:' : 
                         step === 2 ? 'Enter Card Number:' : 'Processing...'}
                    </span>
                    
                    {step < 3 ? (
                        <input 
                            autoFocus
                            type={step === 1 ? 'email' : 'text'} 
                            className="bg-transparent border-none outline-none text-white w-full caret-[#ff003c]"
                            value={inputVal}
                            onChange={(e) => setInputVal(e.target.value)}
                            placeholder="_"
                        />
                    ) : (
                        <span className="animate-pulse">_</span>
                    )}
                </form>
             </div>
          </div>
          
          <button onClick={onCancel} className="absolute top-4 right-4 text-[#444] hover:text-white uppercase text-xs tracking-widest">[ABORT]</button>
       </div>
    </section>
  );
};

export default TerminalCheckout;
