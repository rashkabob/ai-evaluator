import React, { useState } from 'react';
import { Download, Check, ArrowUpRight, ArrowDownRight, Zap, DollarSign, Hash } from 'lucide-react';
import { EvaluationResult } from '../types';

interface ComparisonResultsCardProps {
  evaluation: EvaluationResult;
}

export const ComparisonResultsCard: React.FC<ComparisonResultsCardProps> = ({ evaluation }) => {
  const [downloaded, setDownloaded] = useState(false);

  const { openai, bedrock } = evaluation.metrics;

  const handleDownloadReport = () => {
    const reportData = {
      title: 'AI Model Evaluator - Comparison Benchmark Report',
      timestamp: new Date(evaluation.timestamp).toISOString(),
      models: {
        openai: evaluation.openaiModel,
        bedrock: evaluation.bedrockModel,
      },
      metrics: {
        openai: {
          cost: `$${openai.cost}`,
          latency: `${openai.latencySeconds}s`,
          tokens: openai.totalTokens,
        },
        bedrock: {
          cost: `$${bedrock.cost}`,
          costDiff: `${bedrock.costDiffPercent && bedrock.costDiffPercent > 0 ? '+' : ''}${bedrock.costDiffPercent ?? 0}%`,
          latency: `${bedrock.latencySeconds}s`,
          latencyDiff: `${bedrock.latencyDiffPercent && bedrock.latencyDiffPercent > 0 ? '+' : ''}${bedrock.latencyDiffPercent ?? 0}%`,
          tokens: bedrock.totalTokens,
        },
      },
      convertedPrompt: evaluation.convertedPrompt,
      openaiOutput: evaluation.openaiOutput,
      bedrockOutput: evaluation.bedrockOutput,
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-eval-report-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  const renderBadge = (diffPercent: number | undefined) => {
    if (diffPercent === undefined || diffPercent === 0) return null;
    const isPositive = diffPercent > 0;
    return (
      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
        +{Math.abs(diffPercent)}%
      </span>
    );
  };

  return (
    <div
      id="card-comparison-results"
      className="w-full bg-white border border-gray-200 rounded-2xl p-6 shadow-xs flex flex-col gap-5 transition-all"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-900">
          Comparison Results
        </h3>
        <button
          id="btn-download-report"
          type="button"
          onClick={handleDownloadReport}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
        >
          {downloaded ? (
            <>
              <Check className="w-4 h-4 text-green-600" />
              <span className="text-green-600">Report Downloaded</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Download report</span>
            </>
          )}
        </button>
      </div>

      {/* Side-by-side comparison cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* OpenAI Card */}
        <div
          id="card-metrics-openai"
          className="bg-gray-50/70 border border-gray-200 rounded-xl p-5 flex flex-col gap-4"
        >
          {/* Title & Logo */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-white text-[11px] font-bold">
              O
            </div>
            <span className="text-sm font-semibold text-gray-900">OpenAI</span>
          </div>

          {/* Primary stats (Cost & Latency) */}
          <div className="grid grid-cols-2 gap-4 pt-1">
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 font-medium">Total Cost</span>
              <div className="text-xl font-bold text-gray-900 mt-1">
                ${openai.cost}
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-gray-500 font-medium">Latency</span>
              <div className="text-xl font-bold text-gray-900 mt-1">
                {openai.latencySeconds}s
              </div>
            </div>
          </div>

          {/* Token count */}
          <div className="pt-2 border-t border-gray-200/60 flex items-center gap-2 text-xs text-gray-600">
            <span className="text-gray-500">Total Token Count:</span>
            <span className="font-semibold text-gray-900">{openai.totalTokens}</span>
          </div>
        </div>

        {/* Bedrock Card */}
        <div
          id="card-metrics-bedrock"
          className="bg-gray-50/70 border border-gray-200 rounded-xl p-5 flex flex-col gap-4"
        >
          {/* Title & Logo */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-amber-600 flex items-center justify-center text-white text-[11px] font-bold">
              B
            </div>
            <span className="text-sm font-semibold text-gray-900">Bedrock</span>
          </div>

          {/* Primary stats (Cost & Latency) */}
          <div className="grid grid-cols-2 gap-4 pt-1">
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 font-medium">Total Cost</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xl font-bold text-gray-900">${bedrock.cost}</span>
                {renderBadge(bedrock.costDiffPercent)}
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-gray-500 font-medium">Latency</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xl font-bold text-gray-900">{bedrock.latencySeconds}s</span>
                {renderBadge(bedrock.latencyDiffPercent)}
              </div>
            </div>
          </div>

          {/* Token count */}
          <div className="pt-2 border-t border-gray-200/60 flex items-center gap-2 text-xs text-gray-600">
            <span className="text-gray-500">Total Token Count:</span>
            <span className="font-semibold text-gray-900">{bedrock.totalTokens}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
