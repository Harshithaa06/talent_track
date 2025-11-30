import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { KanbanBoard } from './components/KanbanBoard';
import { Login } from './components/Login';
import { JobApplication, UserRole } from './types';
import { MOCK_APPLICATIONS } from './constants';

const AppContent: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [applications, setApplications] = useState<JobApplication[]>(MOCK_APPLICATIONS);
  
  if (!userRole) {
    return <Login onLogin={setUserRole} />;
  }

  const handleAddApplication = (newApp: JobApplication) => {
    setApplications([...applications, newApp]);
  };

  const handleUpdateStatus = (id: string, newStatus: JobApplication['status']) => {
    setApplications(apps => apps.map(app => 
      app.id === id ? { ...app, status: newStatus, lastUpdated: new Date() } : app
    ));
  };

  const handleLogout = () => {
    setUserRole(null);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar role={userRole} onLogout={handleLogout} />
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <Header role={userRole} />
        <main className="flex-1 overflow-auto p-6 scroll-smooth">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard applications={applications} role={userRole} />} />
            
            {/* Reuse Kanban/Application board for demonstration across roles */}
            <Route 
              path="/applications" 
              element={
                <KanbanBoard 
                  applications={applications} 
                  onUpdateStatus={handleUpdateStatus} 
                  onAddApplication={handleAddApplication}
                />
              } 
            />
            {/* Fallback routes for demo links */}
            <Route path="/companies" element={<div className="p-10 text-center text-gray-500">Companies List Component</div>} />
            <Route path="/candidates" element={<div className="p-10 text-center text-gray-500">Candidates Component</div>} />
            <Route path="/partners" element={<div className="p-10 text-center text-gray-500">University Partners Component</div>} />
            <Route path="/users" element={<div className="p-10 text-center text-gray-500">User Management Component</div>} />
            <Route path="/reports" element={<div className="p-10 text-center text-gray-500">Reports Component</div>} />
            
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;