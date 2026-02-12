
import React from 'react';
import { Icons } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Intelligence Hub', icon: Icons.Dashboard },
    { id: 'employees', label: 'Human Capital', icon: Icons.Users },
    { id: 'payroll', label: 'Fiscal Operations', icon: Icons.BankNotes },
    { id: 'insights', label: 'Cognitive Suite', icon: Icons.Sparkles },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
            Vertex
            <span className="font-light text-slate-400">HRM</span>
          </h1>
          <p className="text-[9px] text-blue-600 mt-1 uppercase font-bold tracking-[0.2em]">Enterprise Core</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                ? 'bg-slate-900 text-white font-medium shadow-lg shadow-slate-200' 
                : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <item.icon />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            Proprietary Engine
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">
            Build by 
            <a 
              href="https://khalid-software-house.web.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline block"
            >
              Khalid Software House
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto custom-scrollbar bg-[#fdfdfe] p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
