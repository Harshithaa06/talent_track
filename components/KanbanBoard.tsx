import React, { useState } from 'react';
import { JobApplication, ApplicationStatus } from '../types';
import { STATUS_COLUMNS } from '../constants';
import { ApplicationCard } from './ApplicationCard';
import { AddApplicationModal } from './AddApplicationModal';
import { Plus } from 'lucide-react';

interface Props {
  applications: JobApplication[];
  onUpdateStatus: (id: string, newStatus: ApplicationStatus) => void;
  onAddApplication: (app: JobApplication) => void;
}

export const KanbanBoard: React.FC<Props> = ({ applications, onUpdateStatus, onAddApplication }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('applicationId', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, status: ApplicationStatus) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('applicationId');
    if (id) {
      onUpdateStatus(id, status);
    }
  };

  const getAppsByStatus = (status: ApplicationStatus) => {
    return applications.filter(app => app.status === status);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Applications</h1>
          <p className="text-gray-500 text-sm mt-1">Manage and track your job search progress</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors"
        >
          <Plus size={18} />
          <span>New Application</span>
        </button>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 h-full min-w-[1200px]">
          {STATUS_COLUMNS.map((status) => (
            <div 
              key={status} 
              className="flex-1 min-w-[280px] flex flex-col bg-gray-50/50 rounded-xl"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, status)}
            >
              <div className="p-3 flex items-center justify-between sticky top-0 bg-gray-50/95 backdrop-blur-sm z-10 rounded-t-xl border-b border-gray-100">
                <h3 className="font-semibold text-gray-700 text-sm">{status}</h3>
                <span className="text-xs font-medium text-gray-400 bg-white px-2 py-0.5 rounded-full border border-gray-100">
                  {getAppsByStatus(status).length}
                </span>
              </div>
              
              <div className="p-3 flex-1 overflow-y-auto space-y-3 custom-scrollbar">
                {getAppsByStatus(status).map((app) => (
                  <ApplicationCard 
                    key={app.id} 
                    application={app} 
                    onDragStart={handleDragStart} 
                  />
                ))}
                {getAppsByStatus(status).length === 0 && (
                  <div className="h-24 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center text-gray-300 text-sm font-medium">
                    Drop here
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <AddApplicationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={onAddApplication}
      />
    </div>
  );
};