
import React from 'react';
import { Plane, Menu } from 'lucide-react';

interface HeaderProps {
  onHomeClick: () => void;
  onEnterprisesClick: () => void;
  onNewsClick: () => void;
  onAppointmentClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHomeClick, onEnterprisesClick, onNewsClick, onAppointmentClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center space-x-3 cursor-pointer group" 
          onClick={onHomeClick}
        >
          <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-colors">
            <Plane className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">低空经济展厅</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <button 
            onClick={onHomeClick} 
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            展厅首页
          </button>
          <button 
            onClick={onEnterprisesClick} 
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            入驻企业
          </button>
          <button 
            onClick={onNewsClick}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            行业动态
          </button>
          <button 
            onClick={onAppointmentClick}
            className="px-6 py-2 bg-[#1e293b] text-white text-sm font-medium rounded-full hover:bg-slate-800 transition-all active:scale-95 shadow-sm"
          >
            预约参观
          </button>
        </nav>

        <div className="md:hidden">
          <Menu className="w-6 h-6 text-slate-600 cursor-pointer" />
        </div>
      </div>
    </header>
  );
};

export default Header;
