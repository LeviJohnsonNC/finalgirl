export type RuleBlock =
  | { type: 'link'; text: string; url: string }
  | { type: 'berith-photos' | 'podarch-photos' | 'destiny-photos'; photos: { id:string; label:string }[] }
  | { type: 'abbey-donkey' }
  | { type: 'wolfe-setups' }
  | { type: 'hellscape-upkeep' }
  | { type: 'groves-setup'; setup: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'callout'; variant?: 'note' | 'critical' | 'designer' | 'tip'; title?: string; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'example'; title: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][]; modalLayout?: 'comparison' | 'records' | 'placements' };

export interface RuleSection {
  id: string;
  title: string;
  parentId?: string;
  order: number;
  body: RuleBlock[];
  seeAlso?: string[];
  tags?: string[];
  source?: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  short: string;
  sectionId?: string;
}

export interface RuleChapter {
  id: string;
  number: string; // e.g. "01"
  title: string;
  subtitle?: string;
  sectionIds: string[]; // IDs of RuleSection rendered as sub-tabs (or single-section chapters)
  tags?: string[];
}

export interface RuleModule {
  id: string;
  title: string;
  source: string;
  sections: RuleSection[];
  chapters: RuleChapter[];
  glossary: GlossaryTerm[];
}
