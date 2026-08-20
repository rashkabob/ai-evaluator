export type OpenAIModel = 'GPT-3.5' | 'GPT-4' | 'GPT-4o' | 'GPT-4o Turbo';
export type BedrockModel = 'Sonnet 3.5' | 'Haiku 3.0' | 'Opus 3.0';

export type OpenAIImageModel = 'DALL-E 3' | 'DALL-E 2';
export type BedrockImageModel = 'Titan Image G1' | 'Amazon Nova Canvas' | 'SDXL on Bedrock';
export type ImageAspectRatio = '1:1' | '16:9' | '4:3' | '9:16';

export type AppView = 'single-prompt' | 'multi-prompt' | 'image-generation';

export interface Attachment {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'doc' | 'csv' | 'text';
  size?: string;
  isNew?: boolean;
  contentSnippet?: string;
  dataUrl?: string;
}

export interface PresetTask {
  id: string;
  title: string;
  prompt: string;
  convertedPrompt: string;
  openaiModel: OpenAIModel;
  bedrockModel: BedrockModel;
  attachments: Attachment[];
  openaiOutput: string;
  bedrockOutput: string;
  metrics: {
    openai: {
      cost: number;
      latencySeconds: number;
      totalTokens: number;
    };
    bedrock: {
      cost: number;
      latencySeconds: number;
      totalTokens: number;
      costDiffPercent: number;
      latencyDiffPercent: number;
    };
  };
}

export interface ModelMetrics {
  cost: number;
  latencySeconds: number;
  totalTokens: number;
  costDiffPercent?: number;
  latencyDiffPercent?: number;
}

export interface EvaluationResult {
  convertedPrompt: string;
  openaiModel: OpenAIModel;
  bedrockModel: BedrockModel;
  openaiOutput: string;
  bedrockOutput: string;
  timestamp: number;
  metrics: {
    openai: ModelMetrics;
    bedrock: ModelMetrics;
  };
}

// Multi-Prompt Flow Types
export interface PromptLibraryItem {
  id: string;
  label: string;
  prompt: string;
  convertedPrompt: string;
  openaiOutput: string;
  bedrockOutput: string;
  openaiTokens: number;
  bedrockTokens: number;
  openaiCost: number;
  bedrockCost: number;
  openaiLatency: number;
  bedrockLatency: number;
}

export interface MultiPromptSuite {
  id: string;
  title: string;
  description: string;
  openaiModel: OpenAIModel;
  bedrockModel: BedrockModel;
  prompts: PromptLibraryItem[];
}

export interface MultiPromptEvaluationResult {
  suiteTitle: string;
  openaiModel: OpenAIModel;
  bedrockModel: BedrockModel;
  timestamp: number;
  items: PromptLibraryItem[];
  totals: {
    openai: {
      totalCost: number;
      avgLatencySeconds: number;
      totalTokens: number;
    };
    bedrock: {
      totalCost: number;
      avgLatencySeconds: number;
      totalTokens: number;
      costSavingsPercent: number;
      speedupPercent: number;
    };
  };
}

// Image Generation Flow Types
export interface PresetImageTask {
  id: string;
  title: string;
  prompt: string;
  convertedPrompt: string;
  negativePrompt?: string;
  aspectRatio: ImageAspectRatio;
  style: string;
  openaiModel: OpenAIImageModel;
  bedrockModel: BedrockImageModel;
  openaiImageUrl: string;
  bedrockImageUrl: string;
  metrics: {
    openai: {
      cost: number;
      latencySeconds: number;
      resolution: string;
    };
    bedrock: {
      cost: number;
      latencySeconds: number;
      resolution: string;
      costDiffPercent: number;
      latencyDiffPercent: number;
    };
  };
}

export interface ImageEvaluationResult {
  prompt: string;
  convertedPrompt: string;
  negativePrompt?: string;
  aspectRatio: ImageAspectRatio;
  style: string;
  openaiModel: OpenAIImageModel;
  bedrockModel: BedrockImageModel;
  openaiImageUrl: string;
  bedrockImageUrl: string;
  timestamp: number;
  metrics: {
    openai: {
      cost: number;
      latencySeconds: number;
      resolution: string;
    };
    bedrock: {
      cost: number;
      latencySeconds: number;
      resolution: string;
      costDiffPercent: number;
      latencyDiffPercent: number;
    };
  };
}

