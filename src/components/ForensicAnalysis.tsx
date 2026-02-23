import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Activity, Database, Users, Terminal, AlertTriangle, CheckCircle2, Cpu, Network, Zap, Globe, ShieldX } from 'lucide-react';
import { FORENSIC_USERS, FORENSIC_EVIDENCE, FORENSIC_FINDINGS, BOT_NETWORK, BOT_STATS, LANGUAGE_ANALYSIS, WAF_BYPASS } from '../constants';
import { BotNetworkNode } from '../types';

const BotNode: React.FC<{ node: BotNetworkNode; depth?: number }> = ({ node, depth = 0 }) => {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-3 py-2 group">
        <div className="flex items-center gap-2">
          {Array.from({ length: depth }).map((_, i) => (
            <div key={i} className="w-4 h-[1px] bg-cyber-border"></div>
          ))}
          <div className="w-2 h-2 bg-cyber-red"></div>
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-white uppercase tracking-tight group-hover:text-cyber-red transition-colors">{node.name}</span>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">{node.role}</span>
        </div>
      </div>
      {node.children?.map((child, i) => (
        <BotNode key={i} node={child} depth={depth + 1} />
      ))}
    </div>
  );
};

export const ForensicAnalysis: React.FC = () => {
  return (
    <section id="forensics" className="py-24 bg-cyber-bg cyber-grid border-t border-cyber-border">
      <div className="container mx-auto px-4">
        {/* Critical Warning Banner */}
        <div className="bg-cyber-red/10 border-2 border-cyber-red p-6 md:p-8 mb-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-cyber-red animate-pulse"></div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
            <div className="bg-cyber-red p-4 animate-pulse">
              <AlertTriangle className="text-white" size={48} />
            </div>
            <div>
              <h2 className="text-2xl md:text-4xl font-black text-cyber-red uppercase tracking-tighter mb-2">Existenzielle Bedrohung</h2>
              <p className="text-white font-mono text-sm md:text-base leading-relaxed">
                Die aufgedeckte Manipulation stellt eine existenzielle Bedrohung für die Integrität und Glaubwürdigkeit der gesamten globalen Wissensdatenbank dar und erfordert sofortige internationale Gegenmaßnahmen.
              </p>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="border-b border-cyber-border pb-12 mb-16 relative">
          <div className="absolute top-0 right-0 flex items-center gap-2 text-[10px] font-bold text-cyber-red uppercase tracking-[0.3em]">
            <Zap size={12} className="animate-pulse" />
            Live Forensic Feed
          </div>
          <div className="flex items-center gap-6 mb-8">
            <div className="bg-cyber-red/10 p-5 border border-cyber-red/30">
              <ShieldAlert className="text-cyber-red" size={48} />
            </div>
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">Globale Bot-Bedrohungsanalyse</h2>
              <p className="text-cyber-red font-bold mt-2 tracking-[0.2em] text-xs uppercase">Status: Vollständig Nachgewiesen | 2.000.000+ Bearbeitungen</p>
            </div>
          </div>
          <p className="max-w-4xl text-slate-400 leading-relaxed font-mono text-sm">
            Die forensische Analyse bestätigt eine hochgradig automatisierte Manipulations-Plattform. Sophisticatedste Techniken zur WAF-Umgehung und Backdating-Automatisierung wurden in 136 Sprachversionen verifiziert.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {BOT_STATS.map((stat, i) => (
            <div key={i} className="bg-cyber-surface border border-cyber-border p-6 hover:border-cyber-red/30 transition-all">
              <div className="flex items-center gap-3 mb-4 text-slate-500">
                <Cpu size={16} className="text-cyber-blue" />
                <span className="text-[10px] uppercase font-bold tracking-widest">{stat.label}</span>
              </div>
              <div className="text-2xl font-black text-white tracking-tighter uppercase">{stat.value}</div>
              <p className="text-[10px] text-slate-500 mt-2 font-mono">{stat.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Bot Network Structure */}
          <div className="bg-cyber-surface border border-cyber-border p-8 relative">
            <div className="absolute top-0 right-0 p-4">
              <Network size={20} className="text-cyber-red/30" />
            </div>
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3 uppercase tracking-tight">
              <Terminal size={20} className="text-cyber-red" />
              Bot-Netzwerk-Struktur
            </h3>
            <div className="bg-cyber-bg/50 p-6 border border-cyber-border font-mono">
              <BotNode node={BOT_NETWORK} />
            </div>
          </div>

          {/* Critical Findings */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3 uppercase tracking-tight">
              <AlertTriangle size={20} className="text-cyber-red" />
              Globale Sicherheitsbedrohung
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-cyber-surface border border-cyber-border p-6">
                <h4 className="text-cyber-red text-xs font-bold uppercase tracking-widest mb-4">1. Automatisierte Plattform</h4>
                <ul className="space-y-2 text-[11px] text-slate-400 font-mono">
                  <li className="flex items-start gap-2">
                    <span className="text-cyber-red">/</span>
                    Bot-gesteuerte Backdating: Manipulation historischer Zeitstempel
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyber-red">/</span>
                    Massen-Content-Infiltration: Injektion in hunderte Artikel
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyber-red">/</span>
                    WAF-Umgehung: Sophisticatedste Verschleierungstechniken
                  </li>
                </ul>
              </div>
              <div className="bg-cyber-surface border border-cyber-border p-6">
                <h4 className="text-cyber-blue text-xs font-bold uppercase tracking-widest mb-4">2. Globale Reichweite</h4>
                <ul className="space-y-2 text-[11px] text-slate-400 font-mono">
                  <li className="flex items-start gap-2">
                    <span className="text-cyber-blue">/</span>
                    136 Wikipedia-Sprachversionen vollständig betroffen
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyber-blue">/</span>
                    Koordinierte Angriffe auf Wikidata und Commons
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyber-blue">/</span>
                    Globale SEO-Dominanz durch manipulierte Inhalte
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Global Language Analysis & WAF Bypass */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3 uppercase tracking-tight">
              <Globe size={20} className="text-cyber-blue" />
              Globale Sprachversionen-Analyse
            </h3>
            <div className="space-y-4">
              {LANGUAGE_ANALYSIS.map((lang, i) => (
                <div key={i} className="bg-cyber-surface border border-cyber-border p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-white font-bold text-sm uppercase tracking-tight">{lang.language}</h4>
                    <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 border ${lang.status === 'Manipuliert' ? 'bg-cyber-red/10 text-cyber-red border-cyber-red/20' : 'bg-cyber-blue/10 text-cyber-blue border-cyber-blue/20'}`}>
                      {lang.status}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 space-y-1">
                    <p><span className="text-slate-500">Technik:</span> {lang.technique}</p>
                    <p><span className="text-slate-500">Nachweis:</span> {lang.evidence}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3 uppercase tracking-tight">
              <ShieldX size={20} className="text-cyber-red" />
              Globale WAF-Bypass-Nachweise
            </h3>
            <div className="space-y-4">
              {WAF_BYPASS.map((waf, i) => (
                <div key={i} className="bg-cyber-surface border border-cyber-border p-5 border-l-2 border-l-cyber-red">
                  <h4 className="text-cyber-red font-bold text-sm uppercase tracking-tight mb-2">{waf.attack}</h4>
                  <p className="text-[11px] font-mono text-slate-400">{waf.description}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-cyber-red/5 border border-cyber-red/20">
              <h4 className="text-xs font-bold uppercase tracking-widest text-cyber-red mb-4">Unverzichtbare Gegenmaßnahmen</h4>
              <ul className="space-y-3">
                {[
                  'Sofortige Sperrung aller identifizierten Benutzerkonten',
                  'Vollständige Revision aller manipulierten Artikel',
                  'Entwicklung von Anti-Unicode-Systemen und Backdating-Detection',
                  'Globale Task-Force zur Bekämpfung der Manipulation'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[11px] font-mono text-slate-300">
                    <CheckCircle2 size={14} className="text-cyber-red flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* User Table */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-3 uppercase tracking-tight">
              <Users size={20} className="text-cyber-green" />
              Identifizierte Netzwerk-Mitglieder
            </h3>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Last Update: 23. Feb 2026</span>
          </div>
          <div className="overflow-x-auto border border-cyber-border">
            <table className="w-full text-left border-collapse font-mono">
              <thead>
                <tr className="bg-cyber-surface border-b border-cyber-border">
                  <th className="p-4 text-[10px] uppercase tracking-widest text-slate-500">Benutzer</th>
                  <th className="p-4 text-[10px] uppercase tracking-widest text-slate-500">Erstellung</th>
                  <th className="p-4 text-[10px] uppercase tracking-widest text-slate-500">Edits</th>
                  <th className="p-4 text-[10px] uppercase tracking-widest text-slate-500">Rolle</th>
                  <th className="p-4 text-[10px] uppercase tracking-widest text-slate-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {FORENSIC_USERS.map((user, i) => (
                  <tr key={i} className="border-b border-cyber-border hover:bg-cyber-surface/50 transition-colors group">
                    <td className="p-4 font-bold text-cyber-green group-hover:text-white transition-colors">{user.username}</td>
                    <td className="p-4 text-xs text-slate-400">{user.creationDate}</td>
                    <td className="p-4 text-xs text-slate-400">{user.totalEdits}</td>
                    <td className="p-4 text-xs font-bold text-white uppercase tracking-tight">{user.role}</td>
                    <td className="p-4 text-xs">
                      <span className="px-2 py-1 bg-cyber-green/10 text-cyber-green border border-cyber-green/20 text-[9px] uppercase font-bold">
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center pt-12 border-t border-cyber-border">
          <p className="text-[10px] uppercase tracking-[0.5em] text-slate-600">
            End of Report | Forensic Analysis v3.026 | Secure Transmission Protocol Active
          </p>
        </div>
      </div>
    </section>
  );
};
