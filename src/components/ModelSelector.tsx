import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { OpenAIModel, BedrockModel } from '../types';

interface ModelSelectorProps {
  openaiModel: OpenAIModel;
  bedrockModel: BedrockModel;
  onSelectOpenAI: (model: OpenAIModel) => void;
  onSelectBedrock: (model: BedrockModel) => void;
}

const OPENAI_MODELS: OpenAIModel[] = ['GPT-3.5', 'GPT-4', 'GPT-4o', 'GPT-4o Turbo'];
const BEDROCK_MODELS: BedrockModel[] = ['Sonnet 3.5', 'Haiku 3.0', 'Opus 3.0'];

export const ModelSelector: React.FC<ModelSelectorProps> = ({
  openaiModel,
  bedrockModel,
  onSelectOpenAI,
  onSelectBedrock,
}) => {
  const [openOpenAI, setOpenOpenAI] = useState(false);
  const [openBedrock, setOpenBedrock] = useState(false);

  const openAIRef = useRef<HTMLDivElement>(null);
  const bedrockRef = useRef<HTMLDivElement>(null);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (openAIRef.current && !openAIRef.current.contains(event.target as Node)) {
        setOpenOpenAI(false);
      }
      if (bedrockRef.current && !bedrockRef.current.contains(event.target as Node)) {
        setOpenBedrock(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* OpenAI Model Select */}
      <div className="flex flex-col gap-2 relative" ref={openAIRef}>
        <label
          htmlFor="select-openai-model"
          className="text-sm font-semibold text-gray-900"
        >
          OpenAI Model
        </label>

        <button
          id="select-openai-model"
          type="button"
          onClick={() => {
            setOpenOpenAI(!openOpenAI);
            setOpenBedrock(false);
          }}
          className={`w-full flex items-center justify-between px-4 py-3 bg-white border ${
            openOpenAI ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-300 hover:border-gray-400'
          } rounded-xl text-left text-sm transition-all focus:outline-none focus:border-blue-500 shadow-sm`}
          aria-haspopup="listbox"
          aria-expanded={openOpenAI}
        >
          <span className="text-gray-900 font-medium">{openaiModel}</span>
          <ChevronDown
            className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
              openOpenAI ? 'rotate-180 text-blue-600' : ''
            }`}
          />
        </button>

        {openOpenAI && (
          <div
            id="openai-model-menu"
            className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-30 py-1.5 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150"
            role="listbox"
          >
            {OPENAI_MODELS.map((model) => {
              const isSelected = model === openaiModel;
              return (
                <button
                  key={model}
                  id={`openai-option-${model}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSelectOpenAI(model);
                    setOpenOpenAI(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between transition-colors ${
                    isSelected
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <span>{model}</span>
                  {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bedrock Model Select */}
      <div className="flex flex-col gap-2 relative" ref={bedrockRef}>
        <label
          htmlFor="select-bedrock-model"
          className="text-sm font-semibold text-gray-900"
        >
          Bedrock Model
        </label>

        <button
          id="select-bedrock-model"
          type="button"
          onClick={() => {
            setOpenBedrock(!openBedrock);
            setOpenOpenAI(false);
          }}
          className={`w-full flex items-center justify-between px-4 py-3 bg-white border ${
            openBedrock ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-300 hover:border-gray-400'
          } rounded-xl text-left text-sm transition-all focus:outline-none focus:border-blue-500 shadow-sm`}
          aria-haspopup="listbox"
          aria-expanded={openBedrock}
        >
          <span className="text-gray-900 font-medium">{bedrockModel}</span>
          <ChevronDown
            className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
              openBedrock ? 'rotate-180 text-blue-600' : ''
            }`}
          />
        </button>

        {openBedrock && (
          <div
            id="bedrock-model-menu"
            className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-30 py-1.5 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150"
            role="listbox"
          >
            {BEDROCK_MODELS.map((model) => {
              const isSelected = model === bedrockModel;
              return (
                <button
                  key={model}
                  id={`bedrock-option-${model}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSelectBedrock(model);
                    setOpenBedrock(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between transition-colors ${
                    isSelected
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <span>{model}</span>
                  {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
