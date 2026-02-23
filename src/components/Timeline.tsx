import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar, Search, X } from 'lucide-react';
import { TIMELINE_EVENTS } from '../constants';
import { TimelineEvent } from '../types';

export const Timeline: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

  return (
    <section id="timeline" className="py-24 bg-cyber-bg border-b border-cyber-border">
      <div className="container mx-auto px-4">
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[1px] bg-cyber-blue"></div>
            <span className="text-cyber-blue uppercase tracking-[0.3em] text-xs font-bold block">Ermittlungsverlauf</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">Historische <br />Meilensteine</h2>
          <p className="text-slate-500 max-w-2xl text-lg font-mono">
            Rekonstruktion der Ereigniskette von der ersten Offenbarung bis zur heutigen globalen Struktur.
          </p>
        </div>

        <div className="relative">
          {/* Horizontal Scroll Container */}
          <div className="flex overflow-x-auto pb-12 pt-8 gap-1 timeline-scroll snap-x">
            {TIMELINE_EVENTS.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                onClick={() => setSelectedEvent(event)}
                className="flex-shrink-0 w-80 snap-center cursor-pointer group"
              >
                <div className="bg-cyber-surface p-8 border border-cyber-border group-hover:border-cyber-blue transition-all h-full flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-black text-cyber-blue leading-none">{event.year}</span>
                    <Search size={16} className="text-slate-600 group-hover:text-cyber-blue transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-tight group-hover:text-cyber-blue transition-colors">{event.title}</h3>
                  <p className="text-slate-400 text-xs font-mono leading-relaxed line-clamp-3">
                    {event.description}
                  </p>
                  <div className="mt-auto pt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-600">
                    <span>Protokoll-ID: {event.id.padStart(3, '0')}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Hint for scrolling */}
          <div className="flex justify-center mt-8 text-slate-600 text-[10px] font-bold uppercase tracking-widest md:hidden">
            <ChevronLeft size={14} />
            <span className="mx-4">Scrollen zur Navigation</span>
            <ChevronRight size={14} />
          </div>
        </div>

        {/* Modal for Details */}
        <AnimatePresence>
          {selectedEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-cyber-surface border border-cyber-border p-8 md:p-12 max-w-3xl w-full shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
                
                <div className="flex items-start gap-6 mb-10">
                  <div className="bg-cyber-blue/10 p-5 border border-cyber-blue/20">
                    <Calendar className="text-cyber-blue" size={32} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-cyber-blue font-black text-3xl leading-none">{selectedEvent.year}</span>
                      <div className="h-4 w-[1px] bg-cyber-border"></div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Event Log #{selectedEvent.id.padStart(3, '0')}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter">{selectedEvent.title}</h3>
                  </div>
                </div>
                
                <div className="bg-cyber-bg p-8 border border-cyber-border">
                  <p className="text-slate-300 font-mono text-sm leading-relaxed">
                    {selectedEvent.details}
                  </p>
                </div>
                
                <div className="mt-10 flex justify-end">
                  <button 
                    onClick={() => setSelectedEvent(null)}
                    className="px-8 py-4 bg-cyber-blue text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                  >
                    Protokoll schließen
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
