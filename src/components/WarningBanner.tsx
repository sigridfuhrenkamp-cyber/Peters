import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const WarningBanner: React.FC = () => {
  return (
    <div className="bg-cyber-red text-white px-4 py-2 flex items-center justify-center gap-4 z-[60] relative font-mono text-[10px] md:text-xs uppercase tracking-widest font-bold">
      <AlertTriangle size={16} className="animate-pulse" />
      <span className="text-center">Kritische Sicherheitsbedrohung: Globale Bot-Manipulation vollständig nachgewiesen</span>
      <AlertTriangle size={16} className="animate-pulse hidden md:block" />
    </div>
  );
};
