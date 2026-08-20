import React from 'react';
import { 
  FileText, 
  Layers, 
  Image as ImageIcon, 
  Bookmark, 
  Bell, 
  Sparkles, 
  SlidersHorizontal, 
  HelpCircle 
} from 'lucide-react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  onSelectView: (view: AppView) => void;
  onOpenHelp: () => void;
  onRestartPrototype: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  onSelectView, 
  onOpenHelp, 
  onRestartPrototype 
}) => {
  return (
    <aside className="w-14 shrink-0 bg-white border-r border-gray-200 flex flex-col items-center py-4 justify-between h-screen sticky top-0 select-none z-20">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Brand / Logo icon (click to restart prototype) */}
        <button 
          id="btn-logo-home"
          onClick={onRestartPrototype}
          className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm hover:bg-blue-700 active:scale-95 transition-all group"
          title="Restart Prototype"
          aria-label="Restart Prototype"
        >
          <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        </button>

        {/* Primary nav buttons for all 3 flows */}
        <nav className="flex flex-col items-center gap-2.5 w-full px-2" aria-label="Main Navigation">
          {/* 1. Single Prompt Evaluator */}
          <button
            id="nav-single-prompt"
            onClick={() => onSelectView('single-prompt')}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all group relative ${
              currentView === 'single-prompt'
                ? 'text-blue-600 bg-blue-50 border border-blue-200 shadow-xs'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
            }`}
            title="Single Prompt"
            aria-label="Single Prompt"
          >
            <FileText className="w-5 h-5" />
            <span className="sr-only">Single Prompt</span>
          </button>

          {/* 2. Prompt Library Flow */}
          <button
            id="nav-multi-prompt"
            onClick={() => onSelectView('multi-prompt')}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
              currentView === 'multi-prompt'
                ? 'text-blue-600 bg-blue-50 border border-blue-200 shadow-xs'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
            }`}
            title="Prompt Library"
            aria-label="Prompt Library"
          >
            <Layers className="w-5 h-5" />
            <span className="sr-only">Prompt Library</span>
          </button>

          {/* 3. Image Generation Flow */}
          <button
            id="nav-image-generation"
            onClick={() => onSelectView('image-generation')}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
              currentView === 'image-generation'
                ? 'text-blue-600 bg-blue-50 border border-blue-200 shadow-xs'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
            }`}
            title="Image Generation Benchmark"
            aria-label="Image Generation Benchmark"
          >
            <ImageIcon className="w-5 h-5" />
            <span className="sr-only">Image Generation Benchmark</span>
          </button>

          <div className="w-6 h-px bg-gray-200 my-1" />

          {/* Saved Benchmarks / Quick Links */}
          <button
            id="nav-benchmarks"
            onClick={() => onOpenHelp()}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            title="Saved Benchmarks"
            aria-label="Saved Benchmarks"
          >
            <Bookmark className="w-5 h-5" />
          </button>
        </nav>
      </div>

      {/* Bottom actions */}
      <div className="flex flex-col items-center gap-2.5 w-full px-2">
        <button
          id="btn-sidebar-help"
          onClick={onOpenHelp}
          className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
          title="Evaluation Guide"
          aria-label="Help and Guide"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>
    </aside>
  );
};

