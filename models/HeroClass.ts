import { AssetKey } from '../constants/assets';
import { SkillUsageUnlock, SetSkill, ClassSkill } from './Skill';

export type HeroBranch = 'escudo' | 'lanza' | 'arco';

export interface HeroSummary {
  id: string;
  name: string;
  nameEs?: string;
  nameEn?: string;
  iconKey: AssetKey;
  branch?: HeroBranch;
}

export interface HeroClass {
  id: string;
  name: string;
  nameEs?: string;
  nameEn?: string;
  branch: HeroBranch;
  obtainOrder: number;
  unlockReqEs: string;
  unlockReqEn: string;
  iconKey: AssetKey;
}

export interface HeroClassDetail extends HeroClass {
  skillUsageUnlocks: SkillUsageUnlock[];
  setSkills: SetSkill[];
  classSkills: ClassSkill[];
}
