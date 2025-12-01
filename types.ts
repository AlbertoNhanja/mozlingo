export enum PlanType {
  FREE = 'Gratuito',
  LINGUISTA = 'Linguista',
  FLUENTE = 'Fluente'
}

export enum Language {
  AUTO = 'Auto-detecção',
  PT = 'Português',
  EN = 'Inglês',
  ES = 'Espanhol',
  DE = 'Alemão',
  CHANGANA = 'Changana',
  EMAKHUWA = 'Emakhuwa',
  SENA = 'Sena',
  LOMWE = 'Lomwe',
  SWAHILI = 'Swahili'
}

export const MOZ_LANGUAGES = [
  Language.CHANGANA,
  Language.EMAKHUWA,
  Language.SENA,
  Language.LOMWE,
  Language.SWAHILI
];

export const SOURCE_LANGUAGES = [
  Language.AUTO,
  Language.PT,
  Language.EN,
  Language.ES,
  Language.DE
];

export interface TranslationRecord {
  id: string;
  originalText: string;
  sourceLang: string;
  targetLang: string; // Could be multiple comma separated
  translatedText: string; // Or JSON string of multiple
  timestamp: number;
  isImage: boolean;
}

export interface User {
  name: string;
  email: string;
  plan: PlanType;
  usageCurrentMonth: number; // in characters
}

export interface PlanLimit {
  maxChars: number;
  canUseOCR: boolean;
  canUseVoice: boolean;
  prioritySupport: boolean;
}

export const PLAN_LIMITS: Record<PlanType, PlanLimit> = {
  [PlanType.FREE]: {
    maxChars: 5000,
    canUseOCR: false,
    canUseVoice: false,
    prioritySupport: false
  },
  [PlanType.LINGUISTA]: {
    maxChars: Infinity, // Unlimited
    canUseOCR: true,
    canUseVoice: false,
    prioritySupport: false
  },
  [PlanType.FLUENTE]: {
    maxChars: Infinity,
    canUseOCR: true,
    canUseVoice: true,
    prioritySupport: true
  }
};
