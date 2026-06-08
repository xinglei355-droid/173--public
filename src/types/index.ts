export interface Template {
  id: string;
  name: string;
  description: string;
  preview: string;
  icon: string;
  color: string;
}

export interface Scoring {
  clarity: number;
  engagement: number;
  structure: number;
  overall: number;
}

export interface RewriteHistory {
  id: string;
  originalContent: string;
  rewrittenContent: string;
  templateId: string;
  templateName: string;
  timestamp: number;
  scoring: Scoring;
}

export interface RewriteResult {
  content: string;
  scoring: Scoring;
}
