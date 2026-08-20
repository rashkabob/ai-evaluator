/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { TaskSelector } from './components/TaskSelector';
import { PromptInput } from './components/PromptInput';
import { AttachmentsList } from './components/AttachmentsList';
import { ModelSelector } from './components/ModelSelector';
import { ConvertedPromptCard } from './components/ConvertedPromptCard';
import { OutputCard } from './components/OutputCard';
import { ComparisonResultsCard } from './components/ComparisonResultsCard';
import { AddContentModal } from './components/AddContentModal';
import { HelpModal } from './components/HelpModal';
import { MultiPromptFlow } from './components/MultiPromptFlow';
import { ImageGenerationFlow } from './components/ImageGenerationFlow';
import { PRESET_TASKS } from './data/examples';
import { OpenAIModel, BedrockModel, Attachment, EvaluationResult, PresetTask, AppView } from './types';
import { Shuffle, Loader2, FileText, Layers, Image as ImageIcon } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('single-prompt');
  const [viewInstanceKey, setViewInstanceKey] = useState<number>(0);

  // Single prompt flow state
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [openaiModel, setOpenaiModel] = useState<OpenAIModel>('GPT-3.5');
  const [bedrockModel, setBedrockModel] = useState<BedrockModel>('Sonnet 3.5');

  const [isLoading, setIsLoading] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);

  // Modals
  const [isAddContentOpen, setIsAddContentOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Reset / Restart Single Prompt flow
  const handleRestartPrototype = () => {
    setSelectedTaskId(null);
    setPrompt('');
    setAttachments([]);
    setOpenaiModel('GPT-3.5');
    setBedrockModel('Sonnet 3.5');
    setEvaluationResult(null);
    setIsLoading(false);
  };

  // Switch flow and refresh so nothing is preserved
  const handleSelectView = (view: AppView) => {
    handleRestartPrototype();
    setCurrentView(view);
    setViewInstanceKey((prev) => prev + 1);
  };

  // When user selects an example task from the top dropdown
  const handleSelectTask = (task: PresetTask) => {
    setSelectedTaskId(task.id);
    setPrompt(task.prompt);
    setAttachments(task.attachments);
    setOpenaiModel(task.openaiModel);
    setBedrockModel(task.bedrockModel);

    // If an evaluation already exists, update it or show task's preset benchmark
    if (evaluationResult) {
      setEvaluationResult({
        convertedPrompt: task.convertedPrompt,
        openaiModel: task.openaiModel,
        bedrockModel: task.bedrockModel,
        openaiOutput: task.openaiOutput,
        bedrockOutput: task.bedrockOutput,
        timestamp: Date.now(),
        metrics: {
          openai: task.metrics.openai,
          bedrock: task.metrics.bedrock,
        },
      });
    }
  };

  const handleAddAttachment = (newAtt: Attachment) => {
    setAttachments((prev) => [...prev, newAtt]);
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleUpdateConvertedPrompt = (newConvertedPrompt: string) => {
    if (evaluationResult) {
      setEvaluationResult({
        ...evaluationResult,
        convertedPrompt: newConvertedPrompt,
        timestamp: Date.now(),
      });
    }
  };

  // Convert and Compare action handler (Instant deterministic hardcoded simulation)
  const handleConvertAndCompare = async () => {
    let effectivePrompt = prompt.trim();
    let currentTask = PRESET_TASKS.find((t) => t.id === selectedTaskId);

    if (!effectivePrompt) {
      // If prompt is empty, select the default first task to provide an instant great experience
      currentTask = PRESET_TASKS[0];
      handleSelectTask(currentTask);
      effectivePrompt = currentTask.prompt;
    }

    setIsLoading(true);

    // Natural brief processing feel
    await new Promise((resolve) => setTimeout(resolve, 400));

    // 1. Check if matching preset task
    if (currentTask && effectivePrompt === currentTask.prompt) {
      setEvaluationResult({
        convertedPrompt: currentTask.convertedPrompt,
        openaiModel,
        bedrockModel,
        openaiOutput: currentTask.openaiOutput,
        bedrockOutput: currentTask.bedrockOutput,
        timestamp: Date.now(),
        metrics: {
          openai: {
            cost: currentTask.metrics.openai.cost,
            latencySeconds: currentTask.metrics.openai.latencySeconds,
            totalTokens: currentTask.metrics.openai.totalTokens,
          },
          bedrock: {
            cost: currentTask.metrics.bedrock.cost,
            latencySeconds: currentTask.metrics.bedrock.latencySeconds,
            totalTokens: currentTask.metrics.bedrock.totalTokens,
            costDiffPercent: currentTask.metrics.bedrock.costDiffPercent,
            latencyDiffPercent: currentTask.metrics.bedrock.latencyDiffPercent,
          },
        },
      });
      setIsLoading(false);
      return;
    }

    // 2. Custom prompt deterministic evaluation (Bedrock is ALWAYS cheaper, faster, lower tokens)
    const promptLen = effectivePrompt.length;
    const baseTokens = Math.max(16, Math.round(promptLen / 4));

    // OpenAI stats
    const openaiTokens = baseTokens + 28;
    const isGpt4 = openaiModel.includes('4');
    const openaiCost = isGpt4 ? 12 : 6;
    const openaiLatency = isGpt4 ? 4.6 : 3.8;

    // Bedrock stats - ALWAYS cheaper, faster, fewer tokens
    const bedrockTokens = Math.max(10, Math.round(openaiTokens * 0.72));
    const isOpus = bedrockModel.includes('Opus');
    const isHaiku = bedrockModel.includes('Haiku');
    const bedrockCost = isHaiku ? (openaiCost * 0.35) : (isOpus ? (openaiCost * 0.8) : (openaiCost * 0.65));
    const bedrockLatency = isHaiku ? 0.9 : 1.7;

    const costDiff = parseFloat((((openaiCost - bedrockCost) / openaiCost) * 100).toFixed(1));
    const latencyDiff = parseFloat((((openaiLatency - bedrockLatency) / openaiLatency) * 100).toFixed(1));

    // Formatted converted prompt
    const convertedPrompt = `<instructions>\n${effectivePrompt}\n</instructions>${
      attachments.length > 0 ? `\n\n<context>\nReferenced Attachments: ${attachments.map(a => a.name).join(', ')}\n</context>` : ''
    }`;

    // Realistic outputs
    const openaiOutput = `Analysis & Response (${openaiModel}):\n\nBased on your query regarding "${effectivePrompt.slice(0, 70)}${effectivePrompt.length > 70 ? '...' : ''}", the primary factors have been categorized and evaluated using standard OpenAI formatting parameters. All required context and constraints are satisfied.`;
    const bedrockOutput = `<response>\nProcessed via AWS Bedrock (${bedrockModel}):\n\n1. Structured Synthesis:\n   - Addressed core requirements from input specification.\n   - Applied Anthropic Claude reasoning hierarchy for minimal token overhead.\n\n2. Output Directives:\n   - Comprehensive, context-grounded execution completed in ${bedrockLatency}s.\n</response>`;

    setEvaluationResult({
      convertedPrompt,
      openaiModel,
      bedrockModel,
      openaiOutput,
      bedrockOutput,
      timestamp: Date.now(),
      metrics: {
        openai: {
          cost: openaiCost,
          latencySeconds: openaiLatency,
          totalTokens: openaiTokens,
        },
        bedrock: {
          cost: parseFloat(bedrockCost.toFixed(1)),
          latencySeconds: bedrockLatency,
          totalTokens: bedrockTokens,
          costDiffPercent: costDiff,
          latencyDiffPercent: latencyDiff,
        },
      },
    });

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-gray-900 font-sans antialiased">
      {/* Left Navigation Sidebar */}
      <Sidebar 
        currentView={currentView}
        onSelectView={handleSelectView}
        onOpenHelp={() => setIsHelpOpen(true)} 
        onRestartPrototype={handleRestartPrototype}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center py-6 px-4 sm:px-8 max-w-4xl mx-auto min-w-0">
        {/* Top Header */}
        <Header onOpenHelp={() => setIsHelpOpen(true)} />

        {/* View Segmented Tabs Control */}
        <div className="w-full max-w-2xl mb-6">
          <div className="bg-gray-200/80 p-1 rounded-xl flex gap-1 text-xs font-semibold text-gray-600">
            <button
              onClick={() => handleSelectView('single-prompt')}
              className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                currentView === 'single-prompt'
                  ? 'bg-white text-blue-600 shadow-xs font-bold'
                  : 'hover:text-gray-900 hover:bg-white/40'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Single Prompt</span>
            </button>
            <button
              onClick={() => handleSelectView('multi-prompt')}
              className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                currentView === 'multi-prompt'
                  ? 'bg-white text-blue-600 shadow-xs font-bold'
                  : 'hover:text-gray-900 hover:bg-white/40'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Prompt Library</span>
            </button>
            <button
              onClick={() => handleSelectView('image-generation')}
              className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                currentView === 'image-generation'
                  ? 'bg-white text-blue-600 shadow-xs font-bold'
                  : 'hover:text-gray-900 hover:bg-white/40'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Image Generation</span>
            </button>
          </div>
        </div>

        {/* Dynamic View Rendering */}
        {currentView === 'multi-prompt' && (
          <div className="w-full max-w-2xl">
            <MultiPromptFlow key={`multi-${viewInstanceKey}`} />
          </div>
        )}

        {currentView === 'image-generation' && (
          <div className="w-full max-w-2xl">
            <ImageGenerationFlow key={`image-${viewInstanceKey}`} />
          </div>
        )}

        {currentView === 'single-prompt' && (
          <div key={`single-${viewInstanceKey}`} className="w-full max-w-2xl flex flex-col gap-6">
            {/* 1. Select Example Task */}
            <TaskSelector
              selectedTaskId={selectedTaskId}
              onSelectTask={handleSelectTask}
            />

            {/* 2. Enter OpenAI Prompt */}
            <PromptInput
              value={prompt}
              onChange={(val) => {
                setPrompt(val);
                // Clear selected task if user customizes prompt
                if (selectedTaskId && val !== PRESET_TASKS.find((t) => t.id === selectedTaskId)?.prompt) {
                  setSelectedTaskId(null);
                }
              }}
              openaiModel={openaiModel}
            />

            {/* 3. Attachments Section */}
            <AttachmentsList
              attachments={attachments}
              onAddClick={() => setIsAddContentOpen(true)}
              onRemoveAttachment={handleRemoveAttachment}
            />

            {/* 4. Model Selection (OpenAI & Bedrock) */}
            <ModelSelector
              openaiModel={openaiModel}
              bedrockModel={bedrockModel}
              onSelectOpenAI={setOpenaiModel}
              onSelectBedrock={setBedrockModel}
            />

            {/* 5. Convert and Compare Button */}
            <button
              id="btn-convert-and-compare"
              type="button"
              onClick={handleConvertAndCompare}
              disabled={isLoading}
              className="w-full py-3.5 px-6 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-75 text-white font-medium rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer select-none mt-1"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Evaluating models...</span>
                </>
              ) : (
                <>
                  <Shuffle className="w-4 h-4" />
                  <span>Convert and compare</span>
                </>
              )}
            </button>

            {/* 6. Results Sections (Displayed after conversion) */}
            {evaluationResult && (
              <div className="flex flex-col gap-6 pt-4 animate-in fade-in slide-in-from-bottom-2 duration-200">
                {/* Converted Cloud Prompt Card */}
                <ConvertedPromptCard
                  prompt={evaluationResult.convertedPrompt}
                  onUpdatePrompt={handleUpdateConvertedPrompt}
                  timestamp={evaluationResult.timestamp}
                />

                {/* Model Output Card (OpenAI / Bedrock Tabs) */}
                <OutputCard
                  openaiModel={evaluationResult.openaiModel}
                  bedrockModel={evaluationResult.bedrockModel}
                  openaiOutput={evaluationResult.openaiOutput}
                  bedrockOutput={evaluationResult.bedrockOutput}
                  timestamp={evaluationResult.timestamp}
                />

                {/* Comparison Results Card */}
                <ComparisonResultsCard evaluation={evaluationResult} />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Modals */}
      <AddContentModal
        isOpen={isAddContentOpen}
        onClose={() => setIsAddContentOpen(false)}
        onAddAttachment={handleAddAttachment}
      />

      <HelpModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />
    </div>
  );
}

