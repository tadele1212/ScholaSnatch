import React from 'react';
import { GraduationCap, Bell } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">ScholarSnatch</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:text-indigo-600 transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="hidden sm:block bg-indigo-50 text-indigo-600 px-4 py-2 rounded-md font-medium text-sm hover:bg-indigo-100 transition-colors">
              My Applications
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;