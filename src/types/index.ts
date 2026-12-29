import type { GlossaryTerm } from '../data/glossary';

export type Theme = 'light' | 'dark';
export type Tab = 'today' | 'branches' | 'situations' | 'notebook';
export type NotebookTab = 'saved' | 'reflection' | 'custom';
export type BranchFilter = 'all' | 'school' | 'thinker' | 'philosophers' | 'psychologists';
export type MapKind = 'cluster' | 'thinkers' | 'schools' | 'all';
export type SituationId = 'stubborn' | 'stuck' | 'pride' | 'checkin' | 'overthinking';

export interface Thinker {
  id: string;
  name: string;
  concept: string;
  branch: 'meaning' | 'ego' | 'connection' | 'mind';
  type: 'philosophers' | 'psychologists';
  avatar: string;
  quote: string;
  coreIdea: string;
  opposes: string;
  practice: string;
  plainTerms: string[];
  example: string;
  connections: Connection[];
  compare: CompareFields;
  kind: 'thinker';
  tradition?: string;
  era?: string;
  shortLabel?: string;
  glossaryTerms?: GlossaryTerm[];
  commonMisconception?: string;
}

export interface Connection {
  type: 'pairs' | 'contrasts';
  label: string;
  target: string;
}

export interface CompareFields {
  suffering: string;
  desire: string;
  people: string;
}

export interface School {
  id: string;
  kind: 'school';
  name: string;
  shortLabel: string;
  tradition: string;
  era: string;
  branch: 'meaning' | 'ego' | 'connection' | 'mind';
  coreQuestion: string;
  concept: string;
  keyThinkers: string[];
  quote: string;
  commonMisconception: string;
  opposes: string;
  practice: string;
  anchor: string;
  connections: Connection[];
  compare: CompareFields;
  type: 'philosophers';
  plainTerms: string[];
  example: string;
  glossaryTerms?: GlossaryTerm[];
}

export type Entry = Thinker | School;

export interface Situation {
  id: SituationId;
  label: string;
  hint: string;
  perspectives: Perspective[];
  reflexVsGrounded: ShiftSide[];
  script: string;
}

export interface Perspective {
  thinker: string;
  text: string;
}

export interface ShiftSide {
  side: 'reflex' | 'grounded';
  label: string;
  items: string[];
}

export interface SavedItem {
  id: string;
  thinkerId: string;
  thinkerName: string;
  concept: string;
  quote: string;
  anchor: string;
  coreIdea: string;
  opposes: string;
  practice: string;
  fieldExample: string;
  savedAt: number;
  branch: string;
  type: 'thinker' | 'school';
}

export interface ReflectionEntry {
  id: string;
  text: string;
  date: number;
}

export interface CustomLesson {
  id: string;
  title: string;
  quote: string;
  opposes: string;
  practice: string;
  createdAt: number;
}

export interface StorageData {
  streak: number;
  lastPracticed: string | null;
  savedItems: SavedItem[];
  reflections: ReflectionEntry[];
  customLessons: CustomLesson[];
  todayCardIndex: number;
  todayCardDate: string;
}

export interface ModalState {
  isOpen: boolean;
  entry: Entry | null;
  compareMode: boolean;
  compareEntry1: Entry | null;
  compareEntry2: Entry | null;
}
