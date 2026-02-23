import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Terminal, Activity, Lock } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cyber-bg cyber-grid">
      <div className="scanline"></div>
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-red/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-blue/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="border border-cyber-border bg-cyber-surface/50 backdrop-blur-xl p-8 md:p-16 relative overflow-hidden"
          >
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyber-red"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyber-red"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyber-red"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyber-red"></div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
              <div className="flex items-center gap-4">
                <div className="bg-cyber-red/20 p-4 border border-cyber-red/50">
                  <ShieldAlert className="text-cyber-red" size={40} />
                </div>
                <div>
                  <h2 className="text-cyber-red font-bold uppercase tracking-[0.3em] text-xs mb-1">Investigation Report</h2>
                  <h1 className="text-3xl md:text-5xl font-black text-white leading-none uppercase tracking-tighter">
                    Case: <span className="text-cyber-red">Global Wikipedia Manipulation</span>
                  </h1>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                <div className="flex items-center gap-2">
                  <Activity size={14} className="text-cyber-green" />
                  <span>System: Online</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock size={14} className="text-cyber-blue" />
                  <span>Level: Restricted</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <p className="text-lg text-slate-300 leading-relaxed mb-8 font-mono">
                  Die umfassende forensisch-wissenschaftliche Untersuchung hat ein hochgrad organisiertes, professionelles Manipulationsnetzwerk aufgedeckt.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-cyber-bg/50 border border-cyber-border">
                    <Terminal size={20} className="text-cyber-green" />
                    <span className="text-xs font-bold uppercase tracking-widest text-white">2.000.000+ Bot-Bearbeitungen analysiert</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-cyber-bg/50 border border-cyber-border">
                    <ShieldAlert size={20} className="text-cyber-red" />
                    <span className="text-xs font-bold uppercase tracking-widest text-white">136 Sprachversionen kompromittiert</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-end gap-6">
                <div className="p-6 bg-cyber-red/5 border border-cyber-red/20 rounded-sm">
                  <h3 className="text-cyber-red text-xs font-bold uppercase tracking-widest mb-2">Current Status</h3>
                  <p className="text-white font-bold text-xl uppercase tracking-tighter">Globale Manipulation vollständig nachgewiesen</p>
                </div>
                <div className="flex gap-4">
                  <a 
                    href="#forensics"
                    className="flex-1 text-center py-4 bg-cyber-red text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                  >
                    Forensik öffnen
                  </a>
                  <a 
                    href="#beliefs"
                    className="flex-1 text-center py-4 border border-cyber-border text-white text-xs font-bold uppercase tracking-widest hover:bg-cyber-surface transition-all"
                  >
                    Ermittlungsgrundlagen
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
