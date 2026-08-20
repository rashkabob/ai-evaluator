import { PresetTask } from '../types';

export const PRESET_TASKS: PresetTask[] = [
  {
    id: 'summarize-meeting-notes',
    title: 'Summarize meeting notes',
    prompt: 'Summarize the key technical decisions, deliverables, and assigned action items from our Q3 Architecture and Sprint Alignment sync with the engineering team.',
    convertedPrompt: '<instructions>\nSummarize the Q3 Architecture and Sprint Alignment meeting.\nExtract and structure:\n1. Key technical architectural decisions\n2. Priority deliverables & milestones\n3. Action items mapped to owners with target dates\n</instructions>\n\n<context>\nReferenced engineering sync notes attached.\n</context>',
    openaiModel: 'GPT-3.5',
    bedrockModel: 'Sonnet 3.5',
    attachments: [
      {
        id: 'att-1',
        name: 'PDF Description',
        type: 'pdf',
        size: '1.2 MB',
        isNew: true,
      }
    ],
    openaiOutput: 'Meeting Summary - Q3 Architecture & Sprint Alignment:\n\nKey Decisions:\n- Approved migration of caching tier to Redis 7 with automatic cluster failover.\n- Set formal deprecation deadline for Legacy API v1 on October 15.\n\nDeliverables:\n- Core database indexing updates scheduled for Sprint 14.\n- Real-time mobile push notification pipeline refactor.\n\nAction Items:\n- Infrastructure Lead: Finalize staging cluster provisioning (Due: Sept 30)\n- Mobile Team: Complete background sync validation (Due: Oct 08)\n- QA Team: Execute query load benchmarks (Due: Oct 12)',
    bedrockOutput: '<meeting_summary>\nKey Outcomes from Q3 Architecture & Sprint Alignment:\n\n1. Architectural Decisions:\n   - Upgrading caching infrastructure to Redis 7 with cluster failover.\n   - Deprecating legacy API v1 endpoints effective October 15.\n\n2. Key Deliverables:\n   - Database index optimization rollout for Sprint 14.\n   - High-throughput mobile notification pipeline.\n\n3. Action Item Owners:\n   - [Infrastructure Lead] Provision staging clusters & connection pools (Sept 30)\n   - [Mobile Lead] Verify background sync on iOS/Android (Oct 08)\n   - [QA Lead] Benchmark peak transaction query load (Oct 12)\n</meeting_summary>',
    metrics: {
      openai: {
        cost: 6,
        latencySeconds: 4.2,
        totalTokens: 16,
      },
      bedrock: {
        cost: 4.2,
        latencySeconds: 1.8,
        totalTokens: 12,
        costDiffPercent: 30.0,
        latencyDiffPercent: 57.1,
      },
    },
  },
  {
    id: 'describe-on-image',
    title: 'Describe on image',
    prompt: 'Analyze this product architectural diagram. Identify the primary bottlenecks in the caching layer and list 3 optimization steps for database query throughput.',
    convertedPrompt: '<instructions>\nYou are an expert systems architect. Review the provided architecture diagram in detail.\n1. Pinpoint bottlenecks specifically within the Redis/Memcached layer.\n2. Formulate 3 actionable steps to increase database query throughput.\n</instructions>\n\n<context>\nProvide concise bullet points followed by expected latency impact.\n</context>',
    openaiModel: 'GPT-4o',
    bedrockModel: 'Sonnet 3.5',
    attachments: [
      {
        id: 'att-img-1',
        name: 'arch_diagram.png',
        type: 'image',
        size: '840 KB',
        isNew: true,
      }
    ],
    openaiOutput: '1. Bottleneck Analysis: The primary bottleneck is synchronous cache invalidation during write spikes.\n2. Optimization Steps:\n- Implement write-behind cache with asynchronous worker queues.\n- Add composite indexing on high-frequency query columns.\n- Enable read-replica connection pooling with dynamic load balancing.',
    bedrockOutput: '<analysis>\nBased on the architecture diagram, the caching layer suffers from cache-stampede on TTL expiration.\n</analysis>\n\n<recommendations>\n1. Implement probabilistic early expiration (XFetch algorithm) to eliminate cache-stampedes.\n2. Introduce read replicas with weighted round-robin distribution to offload 65% of analytical queries.\n3. Implement query result pagination and Redis pipelining for batch operations.\n</recommendations>',
    metrics: {
      openai: {
        cost: 12,
        latencySeconds: 3.2,
        totalTokens: 420,
      },
      bedrock: {
        cost: 7.5,
        latencySeconds: 1.6,
        totalTokens: 340,
        costDiffPercent: 37.5,
        latencyDiffPercent: 50.0,
      },
    },
  },
  {
    id: 'extract-pdf-data',
    title: 'Extract PDF data',
    prompt: 'Extract all table records from the quarterly earnings financial statement, calculating year-over-year EBIT margin change and total operating expenditures in JSON format.',
    convertedPrompt: '<instructions>\nExtract all table records from the attached quarterly financial statement.\nReturn structured data matching this schema:\n{\n  "revenue": number,\n  "operating_expenditures": number,\n  "ebit_margin_yoy_change": string,\n  "line_items": array\n}\nEnsure strict JSON syntax.\n</instructions>',
    openaiModel: 'GPT-4',
    bedrockModel: 'Sonnet 3.5',
    attachments: [
      {
        id: 'att-pdf-1',
        name: 'Q3_Earnings_Report.pdf',
        type: 'pdf',
        size: '3.4 MB',
        isNew: true,
      }
    ],
    openaiOutput: '{\n  "revenue": 142500000,\n  "operating_expenditures": 89400000,\n  "ebit_margin_yoy_change": "+3.4%",\n  "line_items": [\n    {"category": "R&D", "amount": 34200000},\n    {"category": "SG&A", "amount": 42100000},\n    {"category": "Depreciation", "amount": 13100000}\n  ]\n}',
    bedrockOutput: '{\n  "revenue": 142500000,\n  "operating_expenditures": 89400000,\n  "ebit_margin_yoy_change": "+3.4%",\n  "line_items": [\n    {\n      "category": "Research & Development",\n      "amount": 34200000\n    },\n    {\n      "category": "Sales, General & Admin",\n      "amount": 42100000\n    },\n    {\n      "category": "Depreciation & Amortization",\n      "amount": 13100000\n    }\n  ]\n}',
    metrics: {
      openai: {
        cost: 18,
        latencySeconds: 5.8,
        totalTokens: 680,
      },
      bedrock: {
        cost: 11.2,
        latencySeconds: 2.7,
        totalTokens: 520,
        costDiffPercent: 37.8,
        latencyDiffPercent: 53.4,
      },
    },
  },
  {
    id: 'document-qa',
    title: 'Document Q&A',
    prompt: 'Based on the company remote work policy, what is the mandatory notice period for international relocation, and what equipment stipends are covered?',
    convertedPrompt: '<context>\nReference Document: Remote Work Policy Handbook 2026\n</context>\n\n<question>\n1. What is the mandatory notice period for international relocation?\n2. What equipment stipends are covered for distributed employees?\n</question>\n\n<instructions>\nAnswer directly using quotes from the document where appropriate. Note any conditional exceptions.\n</instructions>',
    openaiModel: 'GPT-3.5',
    bedrockModel: 'Haiku 3.0',
    attachments: [
      {
        id: 'att-doc-1',
        name: 'Policy_Handbook_v4.docx',
        type: 'doc',
        size: '512 KB',
        isNew: true,
      }
    ],
    openaiOutput: '1. Notice Period: Employees must provide a minimum 60-day written notice to HR and department leadership prior to international relocation for tax assessment.\n2. Equipment Stipend: Up to $1,500 initial setup stipend upon hiring, plus an annual $500 refresh allowance for ergonomic peripherals.',
    bedrockOutput: 'According to Section 4.2 of the Remote Work Policy:\n\n- International Relocation: A mandatory 60-calendar-day prior notice is required to verify local labor compliance and tax jurisdiction.\n- Equipment Stipends:\n  * Initial Home Office Grant: $1,500 one-time reimbursement.\n  * Annual Technology Maintenance: $500 per fiscal year for monitor, chair, or desk hardware.',
    metrics: {
      openai: {
        cost: 4,
        latencySeconds: 2.8,
        totalTokens: 310,
      },
      bedrock: {
        cost: 1.5,
        latencySeconds: 0.9,
        totalTokens: 230,
        costDiffPercent: 62.5,
        latencyDiffPercent: 67.9,
      },
    },
  },
  {
    id: 'csv-qa',
    title: 'CSV Q&A',
    prompt: 'Query the attached customer churn dataset: what is the churn rate for customers on annual vs monthly plans with support tickets > 3?',
    convertedPrompt: '<task>\nAnalyze the uploaded customer churn CSV dataset.\nCalculate churn rate percentage segmented by:\n- Plan Type: Annual vs Monthly\n- Condition: support_tickets > 3\n</task>\n\n<output_format>\nProvide summary statistics, comparative percentages, and key drivers.\n</output_format>',
    openaiModel: 'GPT-4o',
    bedrockModel: 'Sonnet 3.5',
    attachments: [
      {
        id: 'att-csv-1',
        name: 'customer_churn_q3.csv',
        type: 'csv',
        size: '1.8 MB',
        isNew: true,
      }
    ],
    openaiOutput: 'Analysis of 12,450 records:\n- Monthly Plan (>3 tickets): 42.8% churn rate (n=1,820)\n- Annual Plan (>3 tickets): 14.1% churn rate (n=640)\n\nKey Finding: Monthly subscribers with elevated ticket volumes are 3.03x more likely to churn compared to annual contract holders.',
    bedrockOutput: '<summary>\nDataset Breakdown (Filtered by support_tickets > 3):\n\n1. Monthly Subscription Tier:\n   - Total Segment: 1,820 accounts\n   - Churned Accounts: 779\n   - Churn Rate: 42.8%\n\n2. Annual Subscription Tier:\n   - Total Segment: 640 accounts\n   - Churned Accounts: 90\n   - Churn Rate: 14.1%\n\nConclusion: Annual commitment dampens churn impact even under customer distress by ~28.7 percentage points.\n</summary>',
    metrics: {
      openai: {
        cost: 8,
        latencySeconds: 3.5,
        totalTokens: 520,
      },
      bedrock: {
        cost: 4.8,
        latencySeconds: 1.7,
        totalTokens: 380,
        costDiffPercent: 40.0,
        latencyDiffPercent: 51.4,
      },
    },
  },
];
