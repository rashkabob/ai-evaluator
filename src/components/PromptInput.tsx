import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (val: string) => void;
  openaiModel: string;
}

export const PromptInput: React.FC<PromptInputProps> = ({
  value,
  onChange,
  openaiModel,
}) => {
  return (
    <div className="w-full flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor="input-openai-prompt"
          className="text-sm font-semibold text-gray-900"
        >
          Enter OpenAI Prompt
        </label>
        {value && (
          <span className="text-xs text-gray-400">
            {value.length} chars · ~{Math.max(1, Math.round(value.length / 4))} tokens
          </span>
        )}
      </div>

      <div className="relative">
        <textarea
          id="input-openai-prompt"
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter your prompt"
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-y min-h-[120px] shadow-sm leading-relaxed"
        />
      </div>
    </div>
  );
};
