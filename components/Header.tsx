import React from 'react';
import { Bell, Search } from 'lucide-react';
import { UserRole } from '../types';

interface Props {
  role: UserRole;
}

export const Header: React.FC<Props> = ({ role }) => {
  const getUserName = () => {
    switch(role) {
      case 'student': return 'Alex Student';
      case 'employer': return 'TechCorp Recruiter';
      case 'officer': return 'Sarah Officer';
      case 'admin': return 'System Admin';
      default: return 'User';
    }
  };

  const getRoleLabel = () => {
    switch(role) {
      case 'student': return 'Computer Science, Year 4';
      case 'employer': return 'Enterprise Hiring Team';
      case 'officer': return 'Placement Department';
      case 'admin': return 'Super Admin';
      default: return '';
    }
  };

  return (
    <header className="h-16 bg-white/80 backdrop-blur-sm border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder={role === 'employer' ? "Search candidates..." : "Search..."}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="h-8 w-px bg-gray-200 mx-2"></div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-gray-900">{getUserName()}</p>
            <p className="text-xs text-gray-500">{getRoleLabel()}</p>
          </div>
          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm
            ${role === 'student' ? 'bg-indigo-500' : ''}
            ${role === 'employer' ? 'bg-emerald-500' : ''}
            ${role === 'officer' ? 'bg-amber-500' : ''}
            ${role === 'admin' ? 'bg-slate-700' : ''}
          `}>
            {getUserName().charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};