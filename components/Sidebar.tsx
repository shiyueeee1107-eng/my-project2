import React from 'react';
import { AppView } from '../types';
import { User, Briefcase, GraduationCap, FolderOpen, Wrench, Mail } from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: AppView.PROFILE, label: 'Profile Overview', icon: <User size={20} /> },
    { id: AppView.EXPERIENCE, label: 'Experience', icon: <Briefcase size={20} /> },
    { id: AppView.EDUCATION, label: 'Education', icon: <GraduationCap size={20} /> },
    { id: AppView.PROJECTS, label: 'Projects & Practice', icon: <FolderOpen size={20} /> },
    { id: AppView.SKILLS, label: 'Skills', icon: <Wrench size={20} /> },
    { id: AppView.CONTACT, label: 'Contact', icon: <Mail size={20} /> },
  ];

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-700 h-screen flex flex-col fixed left-0 top-0 overflow-y-auto z-10 hidden md:flex">
      <div className="p-8 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          石悦
        </h1>
        <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest">Shi Yue</p>
        <p className="text-blue-400 text-xs mt-2 font-medium">Urban Studies & Planning</p>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium
              ${currentView === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="text-xs text-slate-500 text-center">
          &copy; 2025 Shi Yue Portfolio
        </div>
      </div>
    </div>
  );
};

export default Sidebar;