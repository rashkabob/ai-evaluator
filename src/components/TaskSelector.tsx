import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Sparkles } from 'lucide-react';
import { PRESET_TASKS } from '../data/examples';
import { PresetTask } from '../types';

interface TaskSelectorProps {
  selectedTaskId: string | null;
  onSelectTask: (task: PresetTask) => void;
}

export const TaskSelector: React.FC<TaskSelectorProps> = ({
  selectedTaskId,
  onSelectTask,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedTask = PRESET_TASKS.find((t) => t.id === selectedTaskId);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (task: PresetTask) => {
    onSelectTask(task);
    setIsOpen(false);
  };

  return (
    <div className="w-full flex flex-col gap-2 relative" ref={dropdownRef}>
      <label
        htmlFor="select-example-task"
        className="text-sm font-semibold text-gray-900"
      >
        Select Example Task
      </label>

      <button
        id="select-example-task"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-3 bg-white border ${
          isOpen ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-300 hover:border-gray-400'
        } rounded-xl text-left text-sm transition-all focus:outline-none focus:border-blue-500 shadow-sm`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={selectedTask ? 'text-gray-900 font-medium' : 'text-gray-500'}>
          {selectedTask ? selectedTask.title : 'Choose an example to see how it works'}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-blue-600' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          id="task-dropdown-menu"
          className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-30 py-1.5 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150"
          role="listbox"
        >
          {PRESET_TASKS.map((task) => {
            const isSelected = task.id === selectedTaskId;
            return (
              <button
                key={task.id}
                id={`task-option-${task.id}`}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(task)}
                className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between transition-colors ${
                  isSelected
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-gray-800 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>{task.title}</span>
                </div>
                {isSelected && <Check className="w-4 h-4 text-blue-600" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
