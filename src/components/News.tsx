import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { NEWS } from '../constants';

export const News: React.FC = () => {
  return (
    <section id="news" className="py-24 bg-cyber-bg">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-cyber-blue mb-4">
              <ShieldCheck size={18} />
              <span className="uppercase tracking-widest text-[10px] font-bold">Amtliche Einsatzberichte</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Aktuelle <br />Ermittlungsstände</h2>
            <p className="text-slate-500 mt-4 text-lg font-mono">
              Offizielle Stellungnahmen und verifizierte Updates zur globalen Untersuchung.
            </p>
          </div>
          <button className="flex items-center gap-2 text-cyber-blue font-bold text-xs uppercase tracking-widest hover:gap-4 transition-all group">
            Archiv einsehen <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {NEWS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-cyber-surface border border-cyber-border hover:border-cyber-blue/50 transition-all flex flex-col group"
            >
              <div className="p-8 flex-grow">
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-cyber-blue/10 text-cyber-blue px-3 py-1 border border-cyber-blue/20 text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-slate-500 text-[10px] font-bold">
                    <Calendar size={12} />
                    {new Date(item.date).toLocaleDateString('de-DE')}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 leading-tight group-hover:text-cyber-blue transition-colors uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed font-mono line-clamp-4">
                  {item.content}
                </p>
              </div>
              <div className="px-8 pb-8">
                <button className="text-[10px] font-bold text-cyber-blue hover:text-white transition-colors flex items-center gap-2 uppercase tracking-widest">
                  Bericht lesen <ArrowRight size={14} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
        
        <div className="mt-16 p-8 bg-cyber-surface border border-cyber-border flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-blue/5 blur-3xl rounded-full"></div>
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-16 h-16 bg-cyber-blue/10 border border-cyber-blue/20 flex items-center justify-center flex-shrink-0">
              <FileText className="text-cyber-blue" size={32} />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white uppercase tracking-tight">Informationssicherheit</h4>
              <p className="text-slate-500 text-xs font-mono">Alle Berichte unterliegen strengen forensischen Prüfverfahren zur Vermeidung von Desinformation.</p>
            </div>
          </div>
          <button className="px-8 py-4 bg-cyber-blue text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all relative z-10">
            BIC-Referenz prüfen
          </button>
        </div>
      </div>
    </section>
  );
};
