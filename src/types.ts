export interface SolutionItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  iconName: string;
  image?: string;
  themeColor?: 'green' | 'red' | 'pink' | 'brown';
}

export interface IndustryItem {
  name: string;
  description: string;
  iconName: string;
  image?: string;
  secondaryImage?: string;
  themeColor?: 'green' | 'red' | 'pink' | 'brown';
}

export interface AiProposal {
  executiveSummary: string;
  recommendedTechStack: string[];
  architecturalHighlights: string[];
  estimatedTimelineWeeks: string;
  estimatedCostMYR: string;
  keyPhases: {
    phaseName: string;
    duration: string;
    description: string;
  }[];
}
