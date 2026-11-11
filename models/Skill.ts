import { HeroSummary } from './HeroClass';
import { AssetKey } from '../constants/assets';

export interface SkillUsageUnlock {
  id: string;
  heroId: string;
  slotNumber: number;
  unlockLevel: number;
}

export interface SetSkill {
  id: string;
  heroId: string;
  slotOrder: number;
  unlockLevel: number;
  nameEs: string;
  nameEn: string;
  descEs: string;
  descEn: string;
  unlockReqEs: string;
  unlockReqEn: string;
}

export interface ClassSkill {
  id: string;
  heroId: string;
  skillOrder: number;
  iconKey: AssetKey;
  nameEs: string;
  nameEn: string;
  descEs: string;
  descEn: string;
  unlockReqEs: string;
  unlockReqEn: string;
  trainingEs: string;
  trainingEn: string;
  xpWithoutMonkey: number | string;
  xpWithMonkey: number | string;
  sharedWith: HeroSummary[];
}

// Interfaz para datos de semilla (donde sharedWith se provee como lista de IDs de héroes)
export interface ClassSkillSeed {
  id: string;
  heroId: string;
  skillOrder: number;
  iconKey: AssetKey;
  nameEs: string;
  nameEn: string;
  descEs: string;
  descEn: string;
  unlockReqEs: string;
  unlockReqEn: string;
  trainingEs: string;
  trainingEn: string;
  xpWithoutMonkey: number | string;
  xpWithMonkey: number | string;
  sharedHeroIds: string[];
}
