import React from 'react';
import { JobApplication } from '../types';
import { STATUS_COLORS } from '../constants';
import { MapPin, DollarSign, Calendar } from 'lucide-react';

interface Props {
  application: JobApplication;
  onDragStart: (e: React.DragEvent, id: string) => void;
}

export const ApplicationCard: React.FC<Props> = ({ application, onDragStart }) => {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, application.id)}
      className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-move active:cursor-grabbing group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden">
             {application.logoUrl ? <img src={application.logoUrl} alt={application.company} className="w-full h-full object-cover" /> : <span className="text-lg font-bold text-gray-400">{application.company[0]}</span>}
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 leading-tight">{application.role}</h4>
            <p className="text-sm text-gray-500">{application.company}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <MapPin size={14} />
          <span>{application.location}</span>
        </div>
        {application.salaryRange && (
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <DollarSign size={14} />
            <span>{application.salaryRange}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-50">
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Calendar size={12} />
          <span>{application.lastUpdated.toLocaleDateString()}</span>
        </div>
        <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${STATUS_COLORS[application.status]}`}>
          {application.status}
        </span>
      </div>
    </div>
  );
};