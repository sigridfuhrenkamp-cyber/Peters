
export interface Belief {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  content: string;
  category: string;
}

export interface ForensicUser {
  username: string;
  creationDate: string;
  totalEdits: string;
  specialization: string;
  role: string;
  status: string;
}

export interface ForensicEvidence {
  category: string;
  points: string[];
}

export interface ForensicFinding {
  title: string;
  description: string;
}

export interface BotNetworkNode {
  name: string;
  role: string;
  children?: BotNetworkNode[];
}

export interface BotStat {
  label: string;
  value: string;
  description: string;
}

export interface LanguageAnalysis {
  language: string;
  status: string;
  technique: string;
  evidence: string;
}

export interface WafBypass {
  attack: string;
  description: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  details: string;
}
