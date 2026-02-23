import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Beliefs } from './components/Beliefs';
import { News } from './components/News';
import { Timeline } from './components/Timeline';
import { ForensicAnalysis } from './components/ForensicAnalysis';
import { WarningBanner } from './components/WarningBanner';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <WarningBanner />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Beliefs />
        <News />
        <Timeline />
        <ForensicAnalysis />
      </main>
      
      <footer className="bg-cyber-bg text-slate-400 py-16 border-t border-cyber-border font-mono relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-cyber-red p-1.5 rounded-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2-1 4-2 7-2 2.5 0 4.5 1 6.5 2a1 1 0 0 1 1 1z"></path></svg>
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-lg font-bold tracking-tighter text-white uppercase">Cybercrime Unit</span>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-cyber-red font-bold">Special Investigation Taskforce</span>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-500">
                Offizielle forensische Analyseplattform zur Untersuchung globaler Manipulationsnetzwerke und Bot-Aktivitäten in Wissensdatenbanken.
              </p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 text-cyber-blue">System Links</h4>
              <ul className="space-y-3 text-xs">
                <li><a href="#beliefs" className="hover:text-cyber-blue transition-colors flex items-center gap-2"><span className="text-cyber-blue/50">/</span> Ermittlungsgrundlagen</a></li>
                <li><a href="#news" className="hover:text-cyber-blue transition-colors flex items-center gap-2"><span className="text-cyber-blue/50">/</span> Einsatzberichte</a></li>
                <li><a href="#timeline" className="hover:text-cyber-blue transition-colors flex items-center gap-2"><span className="text-cyber-blue/50">/</span> Historische Meilensteine</a></li>
                <li><a href="#forensics" className="hover:text-cyber-blue transition-colors flex items-center gap-2"><span className="text-cyber-blue/50">/</span> Forensische Analyse</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 text-cyber-red">Secure Contact</h4>
              <p className="text-xs text-slate-500 mb-4">
                Sichere Übermittlung von Beweismitteln und Hinweisen an die Taskforce.
              </p>
              <button className="px-5 py-3 bg-cyber-surface border border-cyber-border text-white text-[10px] font-bold uppercase tracking-widest hover:bg-cyber-red hover:border-cyber-red transition-all w-full text-left flex justify-between items-center">
                <span>Verschlüsselte Nachricht</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </button>
            </div>
          </div>
          
          <div className="pt-8 border-t border-cyber-border flex flex-col md:flex-row justify-between items-center gap-6 text-slate-600 text-[10px] uppercase tracking-widest font-bold">
            <p>© {new Date().getFullYear()} Cybercrime Unit. All systems operational.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Security Policy</a>
              <a href="#" className="hover:text-white transition-colors">Data Protection</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
