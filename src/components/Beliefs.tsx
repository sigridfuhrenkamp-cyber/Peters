import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { BELIEFS } from '../constants';

export const Beliefs: React.FC = () => {
  return (
    <section id="beliefs" className="py-24 bg-cyber-bg border-y border-cyber-border">
      <div className="container mx-auto px-4">
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[1px] bg-cyber-red"></div>
            <span className="text-cyber-red uppercase tracking-[0.3em] text-xs font-bold block">Ermittlungsgrundlagen</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">Kernprinzipien der <br />Untersuchung</h2>
          <p className="text-slate-500 max-w-2xl text-lg font-mono">
            Unsere Analyse basiert auf objektiven forensischen Standards zur Identifizierung von Manipulationsmustern in globalen Wissensdatenbanken.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {BELIEFS.map((belief, index) => {
            const IconComponent = (Icons as any)[belief.icon];
            return (
              <motion.div
                key={belief.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-cyber-surface p-10 border border-cyber-border hover:border-cyber-red/50 transition-all duration-300 group"
              >
                <div className="mb-8 inline-block p-4 bg-cyber-bg border border-cyber-border group-hover:border-cyber-red transition-colors">
                  {IconComponent && <IconComponent className="text-cyber-red" size={24} />}
                </div>
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight group-hover:text-cyber-red transition-colors">{belief.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-mono">
                  {belief.description}
                </p>
                <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-600">
                  <div className="w-2 h-2 rounded-full bg-cyber-green/50"></div>
                  <span>Status: Verifiziert</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
