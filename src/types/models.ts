export type SessionReference = 'morning' | 'evening' | 'general';

export type StopRule = 'first_reached' | 'both_reached';

export type CompletionCue = 'beep' | 'om_tat_sat' | 'both';

export interface SessionConfig {
  mantraId?: string;
  targetCount?: number;
  targetDurationSec?: number;
  stopRule: StopRule;
  completionCue: CompletionCue;
  reference: SessionReference;
}

export interface Session {
  id: number;
  startedAt: string;
  endedAt: string;
  reference: SessionReference;
  mantraId?: string;
  targetCount?: number;
  targetDurationSec?: number;
  finalCount: number;
  finalDurationSec: number;
  stopReason: 'manual' | 'target_count' | 'target_time' | 'both';
}

export type MantraType = 'weekday' | 'universal';

export interface Mantra {
  id: string;
  textDevanagari: string;
  transliteration: string;
  meaningShort: string;
  type: MantraType;
  weekday?: string;
  traditionTag: string;
  difficulty: 'short' | 'medium' | 'long';
}
