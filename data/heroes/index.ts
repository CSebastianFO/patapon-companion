import {
  SHIELD_HEROES,
  SHIELD_SKILL_USAGE_UNLOCKS,
  SHIELD_SET_SKILLS,
  SHIELD_CLASS_SKILLS,
} from './shieldHeroes';
import {
  SPEAR_HEROES,
  SPEAR_SKILL_USAGE_UNLOCKS,
  SPEAR_SET_SKILLS,
  SPEAR_CLASS_SKILLS,
} from './spearHeroes';
import {
  BOW_HEROES,
  BOW_SKILL_USAGE_UNLOCKS,
  BOW_SET_SKILLS,
  BOW_CLASS_SKILLS,
} from './bowHeroes';
import { HeroClass } from '../../models/HeroClass';
import { SkillUsageUnlock, SetSkill, ClassSkillSeed } from '../../models/Skill';

export const ALL_HERO_CLASSES: HeroClass[] = [
  ...SHIELD_HEROES,
  ...SPEAR_HEROES,
  ...BOW_HEROES,
];

export const INITIAL_SKILL_USAGE_UNLOCKS: SkillUsageUnlock[] = [
  ...SHIELD_SKILL_USAGE_UNLOCKS,
  ...SPEAR_SKILL_USAGE_UNLOCKS,
  ...BOW_SKILL_USAGE_UNLOCKS,
];

export const INITIAL_SET_SKILLS: SetSkill[] = [
  ...SHIELD_SET_SKILLS,
  ...SPEAR_SET_SKILLS,
  ...BOW_SET_SKILLS,
];

export const INITIAL_CLASS_SKILLS: ClassSkillSeed[] = [
  ...SHIELD_CLASS_SKILLS,
  ...SPEAR_CLASS_SKILLS,
  ...BOW_CLASS_SKILLS,
];
