import React from 'react';
import { X, Sparkles, ArrowRightLeft, DollarSign, Clock, FileCode } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        id="modal-help-guide"
        className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-xl border border-gray-200 flex flex-col gap-5 relative max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-semibold text-gray-900">How AI Evaluator Works</h3>
          </div>
          <button
            id="btn-close-help-modal"
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Explanations */}
        <div className="flex flex-col gap-4 text-sm text-gray-600 leading-relaxed">
          <div className="flex items-start gap-3 p-3 bg-blue-50/60 rounded-xl border border-blue-100">
            <ArrowRightLeft className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-gray-900 block text-xs uppercase tracking-wide">
                Prompt Conversion Engine
              </span>
              <p className="mt-1 text-xs text-gray-700">
                Transforms conversational OpenAI style prompts into Anthropic Bedrock Claude XML-structured prompts (<code className="bg-blue-100 px-1 py-0.5 rounded">&lt;instructions&gt;</code>, <code className="bg-blue-100 px-1 py-0.5 rounded">&lt;context&gt;</code>) for optimal token economy and reasoning quality.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-emerald-50/60 rounded-xl border border-emerald-100">
            <Clock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-gray-900 block text-xs uppercase tracking-wide">
                Latency & Performance Benchmarks
              </span>
              <p className="mt-1 text-xs text-gray-700">
                Measures end-to-end response time across both OpenAI (e.g. GPT-3.5 / GPT-4o) and AWS Bedrock (e.g. Claude 3.5 Sonnet / Haiku).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-amber-50/60 rounded-xl border border-amber-100">
            <DollarSign className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-gray-900 block text-xs uppercase tracking-wide">
                Cost & Token Comparison
              </span>
              <p className="mt-1 text-xs text-gray-700">
                Calculates total input/output token counts and estimates production cost metrics with relative percentage differences.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-gray-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700 transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
