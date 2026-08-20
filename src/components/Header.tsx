import React from 'react';
import { HelpCircle } from 'lucide-react';

interface HeaderProps {
  onOpenHelp: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenHelp }) => {
  return (
    <header className="w-full flex items-center justify-between py-6 px-4 max-w-3xl mx-auto border-b border-gray-100 mb-6">
      <div className="w-8" aria-hidden="true" />
      <h1 className="text-xl font-semibold text-gray-900 tracking-tight text-center">
        AI Evaluator
      </h1>
      <button
        id="btn-header-help"
        onClick={onOpenHelp}
        className="w-8 h-8 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400"
        title="About AI Evaluator"
        aria-label="About AI Evaluator"
      >
        <HelpCircle className="w-5 h-5" />
      </button>
    </header>
  );
};
