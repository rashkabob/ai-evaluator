import React, { useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';
import { OpenAIModel, BedrockModel } from '../types';

interface OutputCardProps {
  openaiModel: OpenAIModel;
  bedrockModel: BedrockModel;
  openaiOutput: string;
  bedrockOutput: string;
  timestamp: number;
}

export const OutputCard: React.FC<OutputCardProps> = ({
  openaiModel,
  bedrockModel,
  openaiOutput,
  bedrockOutput,
  timestamp,
}) => {
  const [activeTab, setActiveTab] = useState<'openai' | 'bedrock'>('openai');
  const [copied, setCopied] = useState(false);
  const [timeAgo, setTimeAgo] = useState('1s ago');

  useEffect(() => {
    const update = () => {
      const elapsed = Math.floor((Date.now() - timestamp) / 1000);
      if (elapsed <= 2) {
        setTimeAgo('1s ago');
      } else if (elapsed < 60) {
        setTimeAgo(`${elapsed}s ago`);
      } else {
        setTimeAgo(`${Math.floor(elapsed / 60)}m ago`);
      }
    };
    update();
    const timer = setInterval(update, 3000);
    return () => clearInterval(timer);
  }, [timestamp]);

  const currentOutput = activeTab === 'openai' ? openaiOutput : bedrockOutput;
  const currentModelName = activeTab === 'openai' ? openaiModel : bedrockModel;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy output', err);
    }
  };

  return (
    <div
      id="card-model-output"
      className="w-full bg-white border border-gray-200 rounded-2xl p-5 shadow-xs flex flex-col gap-4 transition-all"
    >
      {/* Tabs */}
      <div className="flex items-center gap-6 border-b border-gray-100 pb-3" role="tablist">
        <button
          id="tab-openai-output"
          role="tab"
          type="button"
          aria-selected={activeTab === 'openai'}
          onClick={() => setActiveTab('openai')}
          className={`relative text-sm font-semibold transition-colors pb-1 ${
            activeTab === 'openai'
              ? 'text-blue-600'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          OpenAI Output
          {activeTab === 'openai' && (
            <span className="absolute bottom-[-13px] left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
          )}
        </button>

        <button
          id="tab-bedrock-output"
          role="tab"
          type="button"
          aria-selected={activeTab === 'bedrock'}
          onClick={() => setActiveTab('bedrock')}
          className={`relative text-sm font-semibold transition-colors pb-1 ${
            activeTab === 'bedrock'
              ? 'text-blue-600'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Bedrock Output
          {activeTab === 'bedrock' && (
            <span className="absolute bottom-[-13px] left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
          )}
        </button>
      </div>

      {/* Model Name Heading */}
      <div className="text-sm font-semibold text-gray-900">
        {currentModelName}
      </div>

      {/* Output Content */}
      <div className="text-sm text-gray-700 leading-relaxed break-words whitespace-pre-line font-normal">
        {currentOutput}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 text-xs text-gray-400 border-t border-gray-100">
        <span>Last updated {timeAgo}</span>
        <button
          id="btn-copy-model-output"
          type="button"
          onClick={handleCopy}
          className="text-gray-400 hover:text-gray-700 transition-colors p-1 rounded-md hover:bg-gray-100"
          title="Copy output text"
          aria-label="Copy output text"
        >
          {copied ? (
            <span className="flex items-center gap-1 text-green-600 font-medium">
              <Check className="w-3.5 h-3.5" /> Copied
            </span>
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
};
