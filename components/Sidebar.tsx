import React from 'react';
import { NavLink } from 'react-router-dom';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  ListTodo, 
  Settings, 
  LogOut, 
  Users, 
  Building, 
  Briefcase,
  FileBarChart
} from 'lucide-react';

interface Props {
  role: UserRole;
  onLogout: () => void;
}

export const Sidebar: React.FC<Props> = ({ role, onLogout }) => {
  
  const getNavItems = () => {
    switch (role) {
      case 'student':
        return [
          { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
          { icon: <ListTodo size={20} />, label: 'My Applications', path: '/applications' },
          { icon: <Building size={20} />, label: 'Companies', path: '/companies' },
        ];
      case 'employer':
        return [
          { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
          { icon: <Briefcase size={20} />, label: 'Post Jobs', path: '/applications' }, // Reusing applications route for demo
          { icon: <Users size={20} />, label: 'Candidates', path: '/candidates' },
        ];
      case 'officer':
        return [
          { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
          { icon: <Users size={20} />, label: 'Students', path: '/applications' },
          { icon: <Building size={20} />, label: 'Partners', path: '/partners' },
        ];
      case 'admin':
        return [
          { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/dashboard' },
          { icon: <Users size={20} />, label: 'User Management', path: '/users' },
          { icon: <FileBarChart size={20} />, label: 'Reports', path: '/reports' },
        ];
      default:
        return [];
    }
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col justify-between">
      <div>
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md">
            T
          </div>
          <span className="text-xl font-bold text-gray-800 tracking-tight">TalentTrack</span>
        </div>

        <div className="px-6 mb-2">
           <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">{role} Portal</span>
        </div>

        <nav className="px-4 space-y-1">
          {getNavItems().map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 font-medium'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-100">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-left text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button 
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 w-full text-left text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors mt-1"
        >
          <LogOut size={20} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};