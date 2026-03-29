import React from 'react';
import { events } from '../data/astronomyData';
import { Calendar } from 'lucide-react';

export const AstronomicalEvents: React.FC = () => {
  return (
    <div className="glass p-4 rounded-2xl border border-white/10 shadow-xl backdrop-blur-xl">
      <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
        <Calendar size={20} className="text-blue-400" /> Peristiwa Astronomi Mendatang
      </h3>
      <div className="space-y-4">
        {events.map((event) => (
          <div key={event.id} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
            <div className="flex justify-between items-start mb-1">
              <h4 className="text-sm font-bold text-white">{event.title}</h4>
              <span className="text-[10px] font-mono text-blue-300 bg-blue-900/30 px-2 py-0.5 rounded-full">
                {event.date}
              </span>
            </div>
            <p className="text-xs text-white/60">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
