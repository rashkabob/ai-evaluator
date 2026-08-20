import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Layers, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Coins, 
  Cpu, 
  ChevronRight, 
  ChevronDown,
  Play,
  RotateCcw,
  Copy,
  Check,
  FileCode,
  Zap,
  TrendingDown
} from 'lucide-react';
import { MULTI_PROMPT_SUITES } from '../data/multiPromptData';
import { OpenAIModel, BedrockModel, MultiPromptSuite, MultiPromptEvaluationResult } from '../types';

export const MultiPromptFlow: React.FC = () => {
  const [selectedSuiteId, setSelectedSuiteId] = useState<string>(MULTI_PROMPT_SUITES[0].id);
  const [selectedSuite, setSelectedSuite] = useState<MultiPromptSuite>(MULTI_PROMPT_SUITES[0]);
  const [openaiModel, setOpenaiModel] = useState<OpenAIModel>('GPT-4o');
  const [bedrockModel, setBedrockModel] = useState<BedrockModel>('Sonnet 3.5');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isPromptsOpen, setIsPromptsOpen] = useState<boolean>(false);
  const [evaluationResult, setEvaluationResult] = useState<MultiPromptEvaluationResult | null>(null);
  const [activeItemIndex, setActiveItemIndex] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSelectSuite = (suite: MultiPromptSuite) => {
    setSelectedSuiteId(suite.id);
    setSelectedSuite(suite);
    setOpenaiModel(suite.openaiModel);
    setBedrockModel(suite.bedrockModel);
    setEvaluationResult(null);
    setActiveItemIndex(0);
  };

  const handleRunBatch = async () => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 500));

    const items = selectedSuite.prompts;
    const totalOpenaiCost = items.reduce((sum, item) => sum + item.openaiCost, 0);
    const totalBedrockCost = items.reduce((sum, item) => sum + item.bedrockCost, 0);
    const totalOpenaiTokens = items.reduce((sum, item) => sum + item.openaiTokens, 0);
    const totalBedrockTokens = items.reduce((sum, item) => sum + item.bedrockTokens, 0);
    const avgOpenaiLatency = parseFloat((items.reduce((sum, item) => sum + item.openaiLatency, 0) / items.length).toFixed(2));
    const avgBedrockLatency = parseFloat((items.reduce((sum, item) => sum + item.bedrockLatency, 0) / items.length).toFixed(2));

    const costSavingsPercent = parseFloat((((totalOpenaiCost - totalBedrockCost) / totalOpenaiCost) * 100).toFixed(1));
    const speedupPercent = parseFloat((((avgOpenaiLatency - avgBedrockLatency) / avgOpenaiLatency) * 100).toFixed(1));

    setEvaluationResult({
      suiteTitle: selectedSuite.title,
      openaiModel,
      bedrockModel,
      timestamp: Date.now(),
      items,
      totals: {
        openai: {
          totalCost: parseFloat(totalOpenaiCost.toFixed(1)),
          avgLatencySeconds: avgOpenaiLatency,
          totalTokens: totalOpenaiTokens,
        },
        bedrock: {
          totalCost: parseFloat(totalBedrockCost.toFixed(1)),
          avgLatencySeconds: avgBedrockLatency,
          totalTokens: totalBedrockTokens,
          costSavingsPercent,
          speedupPercent,
        },
      },
    });

    setIsLoading(false);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider">
          <Layers className="w-3.5 h-3.5" />
          Prompt Library
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          Prompt Library Comparison
        </h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto">
          Test multiple prompts simultaneously. Compare token usage, latency, and cost reduction across an entire collection on AWS Bedrock.
        </p>
      </div>

      {/* Main Suite Form Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Preset Suite Picker */}
        <div className="p-4 sm:p-5 border-b border-gray-100 bg-gray-50/70">
          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
            Select Prompt Collection
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {MULTI_PROMPT_SUITES.map((suite) => {
              const isSelected = selectedSuiteId === suite.id;
              return (
                <button
                  key={suite.id}
                  onClick={() => handleSelectSuite(suite)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50/70 shadow-sm ring-1 ring-blue-500'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-gray-900">{suite.title}</span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      {suite.prompts.length} prompts
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-2">{suite.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Collapsible Prompts Accordion Dropdown */}
        <div className="p-4 sm:p-6 space-y-4">
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-gray-50/40">
            <button
              type="button"
              onClick={() => setIsPromptsOpen(!isPromptsOpen)}
              className="w-full p-3.5 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
            >
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-gray-800">
                  View prompts in this collection ({selectedSuite.prompts.length})
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                <span>{isPromptsOpen ? 'Hide' : 'Show'}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isPromptsOpen ? 'rotate-180' : ''}`} />
              </div>
            </button>

            {isPromptsOpen && (
              <div className="p-3.5 pt-0 space-y-2.5 border-t border-gray-200/60 mt-1">
                {selectedSuite.prompts.map((item) => (
                  <div 
                    key={item.id}
                    className="p-3 rounded-lg border border-gray-200 bg-white"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-gray-800">{item.label}</span>
                      <span className="text-[11px] text-gray-400 font-mono">~{item.openaiTokens} tokens</span>
                    </div>
                    <p className="text-xs text-gray-600 font-mono bg-gray-50 p-2 rounded border border-gray-100">
                      {item.prompt}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Model Selector Bar */}
          <div className="pt-2 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                OpenAI Baseline Model
              </label>
              <select
                value={openaiModel}
                onChange={(e) => setOpenaiModel(e.target.value as OpenAIModel)}
                className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm font-medium text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="GPT-3.5">GPT-3.5</option>
                <option value="GPT-4">GPT-4</option>
                <option value="GPT-4o">GPT-4o</option>
                <option value="GPT-4o Turbo">GPT-4o Turbo</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                AWS Bedrock Model
              </label>
              <select
                value={bedrockModel}
                onChange={(e) => setBedrockModel(e.target.value as BedrockModel)}
                className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm font-medium text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Sonnet 3.5">Anthropic Claude (Sonnet 3.5)</option>
                <option value="Haiku 3.0">Anthropic Claude (Haiku 3.0)</option>
                <option value="Opus 3.0">Anthropic Claude (Opus 3.0)</option>
              </select>
            </div>
          </div>

          {/* Action button */}
          <div className="pt-3">
            <button
              onClick={handleRunBatch}
              disabled={isLoading}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold text-sm rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all disabled:opacity-75"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Running Suite Across All Prompts...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  Run & Compare Multi-Prompt Suite
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      {evaluationResult && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
          {/* Aggregate Performance Matrix */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-gray-900">
                  Batch Evaluation Summary: {evaluationResult.suiteTitle}
                </h2>
                <p className="text-xs text-gray-500">
                  Aggregated across {evaluationResult.items.length} prompts ({evaluationResult.openaiModel} vs {evaluationResult.bedrockModel})
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold border border-green-200">
                <TrendingDown className="w-3.5 h-3.5" />
                {evaluationResult.totals.bedrock.costSavingsPercent}% Lower Cost & {evaluationResult.totals.bedrock.speedupPercent}% Faster
              </div>
            </div>

            {/* Metrics grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-200/80">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 mb-1">
                  <Coins className="w-4 h-4 text-emerald-600" />
                  Total Suite Cost
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-gray-900">${evaluationResult.totals.bedrock.totalCost}</span>
                  <span className="text-xs text-gray-400 line-through">${evaluationResult.totals.openai.totalCost}</span>
                  <span className="text-xs font-semibold text-emerald-600">
                    -{evaluationResult.totals.bedrock.costSavingsPercent}%
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1">Bedrock generates significant batch savings</p>
              </div>

              <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-200/80">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 mb-1">
                  <Clock className="w-4 h-4 text-blue-600" />
                  Avg Prompt Latency
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-gray-900">{evaluationResult.totals.bedrock.avgLatencySeconds}s</span>
                  <span className="text-xs text-gray-400 line-through">{evaluationResult.totals.openai.avgLatencySeconds}s</span>
                  <span className="text-xs font-semibold text-blue-600">
                    -{evaluationResult.totals.bedrock.speedupPercent}%
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1">Sub-second response streaming</p>
              </div>

              <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-200/80">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 mb-1">
                  <Cpu className="w-4 h-4 text-indigo-600" />
                  Total Token Consumption
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-gray-900">{evaluationResult.totals.bedrock.totalTokens}</span>
                  <span className="text-xs text-gray-400 line-through">{evaluationResult.totals.openai.totalTokens}</span>
                  <span className="text-xs font-semibold text-indigo-600">
                    -{parseFloat((((evaluationResult.totals.openai.totalTokens - evaluationResult.totals.bedrock.totalTokens) / evaluationResult.totals.openai.totalTokens) * 100).toFixed(0))}%
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1">Efficient XML structured schema</p>
              </div>
            </div>
          </div>

          {/* Individual Prompt Drill-Down */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/60">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                Inspect Individual Prompt Results
              </span>
              <div className="flex gap-1">
                {evaluationResult.items.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveItemIndex(idx)}
                    className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                      activeItemIndex === idx
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    Prompt {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Prompt View */}
            {evaluationResult.items[activeItemIndex] && (
              <div className="p-5 space-y-4">
                <div className="p-3 rounded-lg bg-gray-50 border border-gray-200">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      {evaluationResult.items[activeItemIndex].label}
                    </span>
                    <button
                      onClick={() => handleCopy(evaluationResult.items[activeItemIndex].convertedPrompt, 'active-converted')}
                      className="text-xs text-gray-500 hover:text-gray-900 flex items-center gap-1 font-medium"
                    >
                      {copiedId === 'active-converted' ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy Converted Prompt
                    </button>
                  </div>
                  <pre className="text-xs font-mono text-gray-800 whitespace-pre-wrap">
                    {evaluationResult.items[activeItemIndex].convertedPrompt}
                  </pre>
                </div>

                {/* Outputs Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* OpenAI Output */}
                  <div className="border border-gray-200 rounded-lg p-4 bg-white flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-2">
                        <span className="text-xs font-bold text-gray-800">OpenAI ({evaluationResult.openaiModel})</span>
                        <span className="text-[11px] font-mono text-gray-500">
                          {evaluationResult.items[activeItemIndex].openaiLatency}s · ${evaluationResult.items[activeItemIndex].openaiCost}
                        </span>
                      </div>
                      <pre className="text-xs font-mono text-gray-700 whitespace-pre-wrap leading-relaxed">
                        {evaluationResult.items[activeItemIndex].openaiOutput}
                      </pre>
                    </div>
                    <div className="mt-3 pt-2 border-t border-gray-100 text-[11px] text-gray-400 font-mono">
                      Tokens: {evaluationResult.items[activeItemIndex].openaiTokens}
                    </div>
                  </div>

                  {/* Bedrock Output */}
                  <div className="border border-blue-200 rounded-lg p-4 bg-blue-50/20 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-blue-100 pb-2 mb-2">
                        <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                          AWS Bedrock ({evaluationResult.bedrockModel})
                        </span>
                        <span className="text-[11px] font-mono text-blue-700 font-medium">
                          {evaluationResult.items[activeItemIndex].bedrockLatency}s · ${evaluationResult.items[activeItemIndex].bedrockCost}
                        </span>
                      </div>
                      <pre className="text-xs font-mono text-gray-800 whitespace-pre-wrap leading-relaxed">
                        {evaluationResult.items[activeItemIndex].bedrockOutput}
                      </pre>
                    </div>
                    <div className="mt-3 pt-2 border-t border-blue-100 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-blue-600 font-semibold">Tokens: {evaluationResult.items[activeItemIndex].bedrockTokens}</span>
                      <span className="text-emerald-600 font-semibold">
                        {(evaluationResult.items[activeItemIndex].openaiCost - evaluationResult.items[activeItemIndex].bedrockCost > 0) && 'Cheaper & Faster'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
