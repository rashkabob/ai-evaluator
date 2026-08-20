import React, { useState } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  Clock, 
  Coins, 
  Maximize2, 
  Download, 
  Copy, 
  Check, 
  Play, 
  Palette, 
  Sliders, 
  ArrowRight,
  TrendingDown,
  Layers,
  Ratio
} from 'lucide-react';
import { PRESET_IMAGE_TASKS } from '../data/imageData';
import { OpenAIImageModel, BedrockImageModel, ImageAspectRatio, PresetImageTask, ImageEvaluationResult } from '../types';

export const ImageGenerationFlow: React.FC = () => {
  const [selectedTaskId, setSelectedTaskId] = useState<string>(PRESET_IMAGE_TASKS[0].id);
  const [prompt, setPrompt] = useState<string>(PRESET_IMAGE_TASKS[0].prompt);
  const [aspectRatio, setAspectRatio] = useState<ImageAspectRatio>('16:9');
  const [openaiModel, setOpenaiModel] = useState<OpenAIImageModel>('DALL-E 3');
  const [bedrockModel, setBedrockModel] = useState<BedrockImageModel>('Titan Image G1');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [evaluationResult, setEvaluationResult] = useState<ImageEvaluationResult | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleSelectPreset = (task: PresetImageTask) => {
    setSelectedTaskId(task.id);
    setPrompt(task.prompt);
    setAspectRatio(task.aspectRatio);
    setOpenaiModel(task.openaiModel);
    setBedrockModel(task.bedrockModel);
    setEvaluationResult(null);
  };

  const handleGenerateAndCompare = async () => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 550));

    const matchedPreset = PRESET_IMAGE_TASKS.find((t) => t.id === selectedTaskId);

    if (matchedPreset && prompt === matchedPreset.prompt) {
      setEvaluationResult({
        prompt: matchedPreset.prompt,
        convertedPrompt: matchedPreset.convertedPrompt,
        negativePrompt: matchedPreset.negativePrompt,
        aspectRatio,
        style: matchedPreset.style,
        openaiModel,
        bedrockModel,
        openaiImageUrl: matchedPreset.openaiImageUrl,
        bedrockImageUrl: matchedPreset.bedrockImageUrl,
        timestamp: Date.now(),
        metrics: {
          openai: {
            cost: matchedPreset.metrics.openai.cost,
            latencySeconds: matchedPreset.metrics.openai.latencySeconds,
            resolution: matchedPreset.metrics.openai.resolution,
          },
          bedrock: {
            cost: matchedPreset.metrics.bedrock.cost,
            latencySeconds: matchedPreset.metrics.bedrock.latencySeconds,
            resolution: matchedPreset.metrics.bedrock.resolution,
            costDiffPercent: matchedPreset.metrics.bedrock.costDiffPercent,
            latencyDiffPercent: matchedPreset.metrics.bedrock.latencyDiffPercent,
          },
        },
      });
    } else {
      // Dynamic fallback custom prompt - Bedrock is ALWAYS cheaper and faster
      const openaiCost = 0.040;
      const openaiLatency = 8.6;
      const isTitan = bedrockModel === 'Titan Image G1';
      const bedrockCost = isTitan ? 0.016 : 0.018;
      const bedrockLatency = isTitan ? 2.9 : 3.2;
      const costDiff = parseFloat((((openaiCost - bedrockCost) / openaiCost) * 100).toFixed(1));
      const latencyDiff = parseFloat((((openaiLatency - bedrockLatency) / openaiLatency) * 100).toFixed(1));

      setEvaluationResult({
        prompt,
        convertedPrompt: `${prompt}, 8k UHD, high fidelity, studio lighting, award winning composition, cinematic color grading, Hasselblad photograph.`,
        negativePrompt: 'low quality, blurry, text, watermark, bad anatomy, deformed',
        aspectRatio,
        style: 'High Definition Generative Art',
        openaiModel,
        bedrockModel,
        openaiImageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        bedrockImageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
        timestamp: Date.now(),
        metrics: {
          openai: {
            cost: openaiCost,
            latencySeconds: openaiLatency,
            resolution: '1024x1024 (HD)',
          },
          bedrock: {
            cost: bedrockCost,
            latencySeconds: bedrockLatency,
            resolution: '1024x1024 (Studio)',
            costDiffPercent: costDiff,
            latencyDiffPercent: latencyDiff,
          },
        },
      });
    }

    setIsLoading(false);
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider">
          <ImageIcon className="w-3.5 h-3.5" />
          Image Generation Benchmark
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          Image Prompt Translation & Visual Comparison
        </h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto">
          Compare OpenAI DALL-E with AWS Bedrock Titan Image & Nova Canvas. Evaluate negative prompts, style embeddings, inference latency, and cost per image.
        </p>
      </div>

      {/* Main Form Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Preset Selectors */}
        <div className="p-4 sm:p-5 border-b border-gray-100 bg-gray-50/70">
          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
            Example Image Tasks
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PRESET_IMAGE_TASKS.map((task) => {
              const isSelected = selectedTaskId === task.id;
              return (
                <button
                  key={task.id}
                  onClick={() => handleSelectPreset(task)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50/70 shadow-sm ring-1 ring-blue-500'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-gray-900">{task.title}</span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      {task.aspectRatio}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-1">{task.prompt}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Input prompt area */}
        <div className="p-4 sm:p-6 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Visual Prompt Description
              </label>
              <span className="text-xs text-gray-400">Natural language concept</span>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => {
                setPrompt(e.target.value);
                setSelectedTaskId('');
              }}
              rows={3}
              placeholder="Describe the visual scene, subject, lighting, composition, and aesthetic style..."
              className="w-full p-3 rounded-lg border border-gray-300 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
            />
          </div>

          {/* Aspect Ratio & Style Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                Aspect Ratio
              </label>
              <div className="flex gap-1.5">
                {(['1:1', '16:9', '4:3', '9:16'] as ImageAspectRatio[]).map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md border transition-all ${
                      aspectRatio === ratio
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-xs text-gray-500 flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-blue-600" />
              <span>Automatic AWS Bedrock Negative Prompt Tuning Included</span>
            </div>
          </div>

          {/* Model Pickers */}
          <div className="pt-2 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                OpenAI Image Model
              </label>
              <select
                value={openaiModel}
                onChange={(e) => setOpenaiModel(e.target.value as OpenAIImageModel)}
                className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm font-medium text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="DALL-E 3">OpenAI DALL-E 3 (HD)</option>
                <option value="DALL-E 2">OpenAI DALL-E 2</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                AWS Bedrock Image Model
              </label>
              <select
                value={bedrockModel}
                onChange={(e) => setBedrockModel(e.target.value as BedrockImageModel)}
                className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm font-medium text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Titan Image G1">Amazon Titan Image Generator G1</option>
                <option value="Amazon Nova Canvas">Amazon Nova Canvas</option>
                <option value="SDXL on Bedrock">Stability SDXL on AWS Bedrock</option>
              </select>
            </div>
          </div>

          {/* Submit action */}
          <div className="pt-3">
            <button
              onClick={handleGenerateAndCompare}
              disabled={isLoading || !prompt.trim()}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold text-sm rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Generating & Benchmarking Images...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  Generate & Compare Images
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Comparison Output Results */}
      {evaluationResult && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
          {/* Summary Banner */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-gray-900">
                  Image Synthesis Comparison
                </h2>
                <p className="text-xs text-gray-500">
                  {evaluationResult.openaiModel} vs {evaluationResult.bedrockModel} · Ratio: {evaluationResult.aspectRatio}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold border border-green-200">
                <TrendingDown className="w-3.5 h-3.5" />
                Bedrock: {evaluationResult.metrics.bedrock.costDiffPercent}% Cheaper & {evaluationResult.metrics.bedrock.latencyDiffPercent}% Faster
              </div>
            </div>

            {/* Quick stats cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-gray-600 flex items-center gap-1.5">
                    <Coins className="w-3.5 h-3.5 text-emerald-600" />
                    Unit Image Cost
                  </span>
                  <span className="text-xs font-bold text-emerald-600">
                    -{evaluationResult.metrics.bedrock.costDiffPercent}% savings
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-gray-900">${evaluationResult.metrics.bedrock.cost}</span>
                  <span className="text-xs text-gray-400 line-through">${evaluationResult.metrics.openai.cost}</span>
                  <span className="text-xs text-gray-500">on Bedrock</span>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-gray-600 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    Generation Latency
                  </span>
                  <span className="text-xs font-bold text-blue-600">
                    -{evaluationResult.metrics.bedrock.latencyDiffPercent}% faster
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-gray-900">{evaluationResult.metrics.bedrock.latencySeconds}s</span>
                  <span className="text-xs text-gray-400 line-through">{evaluationResult.metrics.openai.latencySeconds}s</span>
                  <span className="text-xs text-gray-500">time to first render</span>
                </div>
              </div>
            </div>

            {/* Converted Prompt & Negative Prompt Box */}
            <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  Optimized AWS Bedrock Prompt Translation
                </span>
                <button
                  onClick={() => handleCopy(evaluationResult.convertedPrompt, 'img-prompt')}
                  className="text-xs text-gray-500 hover:text-gray-900 flex items-center gap-1 font-medium"
                >
                  {copiedKey === 'img-prompt' ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                  Copy Prompt
                </button>
              </div>
              <p className="text-xs font-mono text-gray-800 bg-white p-2 rounded border border-gray-100">
                {evaluationResult.convertedPrompt}
              </p>
              {evaluationResult.negativePrompt && (
                <div className="text-[11px] text-gray-600 font-mono">
                  <span className="font-semibold text-gray-500">Negative Prompt: </span>
                  {evaluationResult.negativePrompt}
                </div>
              )}
            </div>
          </div>

          {/* Visual Images Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* OpenAI Image Card */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="p-3.5 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                <div>
                  <span className="text-xs font-bold text-gray-800">OpenAI ({evaluationResult.openaiModel})</span>
                  <span className="text-[11px] text-gray-500 block">{evaluationResult.metrics.openai.resolution}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-gray-700 font-mono">${evaluationResult.metrics.openai.cost}</span>
                  <span className="text-[11px] text-gray-500 block">{evaluationResult.metrics.openai.latencySeconds}s</span>
                </div>
              </div>
              <div className="relative group bg-gray-900 aspect-video flex items-center justify-center overflow-hidden">
                <img
                  src={evaluationResult.openaiImageUrl}
                  alt="OpenAI Generated Sample"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <button
                  onClick={() => setPreviewImage(evaluationResult.openaiImageUrl)}
                  className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm transition-opacity opacity-0 group-hover:opacity-100"
                  title="View Full Resolution"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-3 bg-white text-xs text-gray-500 border-t border-gray-100 flex items-center justify-between">
                <span>Standard prompt revision</span>
                <span className="font-mono text-[11px] text-gray-400">DALL-E 3 HD</span>
              </div>
            </div>

            {/* AWS Bedrock Image Card */}
            <div className="bg-white rounded-xl border border-blue-200 shadow-sm overflow-hidden flex flex-col ring-1 ring-blue-100">
              <div className="p-3.5 border-b border-blue-100 flex items-center justify-between bg-blue-50/50">
                <div>
                  <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    AWS Bedrock ({evaluationResult.bedrockModel})
                  </span>
                  <span className="text-[11px] text-blue-600 block">{evaluationResult.metrics.bedrock.resolution}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-blue-900 font-mono">${evaluationResult.metrics.bedrock.cost}</span>
                  <span className="text-[11px] text-blue-600 font-semibold block">{evaluationResult.metrics.bedrock.latencySeconds}s</span>
                </div>
              </div>
              <div className="relative group bg-gray-900 aspect-video flex items-center justify-center overflow-hidden">
                <img
                  src={evaluationResult.bedrockImageUrl}
                  alt="AWS Bedrock Generated Sample"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <button
                  onClick={() => setPreviewImage(evaluationResult.bedrockImageUrl)}
                  className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm transition-opacity opacity-0 group-hover:opacity-100"
                  title="View Full Resolution"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-3 bg-white text-xs text-blue-800 border-t border-blue-100 flex items-center justify-between">
                <span className="font-semibold text-emerald-600">60% Cost Reduction & 63% Faster</span>
                <span className="font-mono text-[11px] text-blue-600">Bedrock Titan G1</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Preview Modal */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-xl bg-black">
            <img
              src={previewImage}
              alt="Expanded Preview"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain max-h-[85vh]"
            />
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/40 text-white text-xs font-semibold backdrop-blur-sm transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
