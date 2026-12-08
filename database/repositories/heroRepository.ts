import { getDatabase } from '../db';
import { HeroClass, HeroClassDetail, HeroSummary, HeroBranch } from '../../models/HeroClass';
import { SkillUsageUnlock, SetSkill, ClassSkill } from '../../models/Skill';
import { AssetKey } from '../../constants/assets';

interface HeroClassRow {
  id: string;
  name: string;
  name_es?: string;
  name_en?: string;
  branch: string;
  obtain_order: number;
  unlock_req_es: string;
  unlock_req_en: string;
  icon_key: string;
}

interface SkillUsageUnlockRow {
  id: string;
  hero_id: string;
  slot_number: number;
  unlock_level: number;
}

interface SetSkillRow {
  id: string;
  hero_id: string;
  slot_order: number;
  unlock_level: number;
  name_es: string;
  name_en: string;
  desc_es: string;
  desc_en: string;
  unlock_req_es: string;
  unlock_req_en: string;
}

interface ClassSkillRow {
  id: string;
  hero_id: string;
  skill_order: number;
  icon_key: string;
  name_es: string;
  name_en: string;
  desc_es: string;
  desc_en: string;
  unlock_req_es: string;
  unlock_req_en: string;
  training_es: string;
  training_en: string;
  xp_without_monkey: number | string;
  xp_with_monkey: number | string;
  shared_hero_ids: string;
}

export async function getAllHeroClasses(): Promise<HeroClass[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<HeroClassRow>(
    `SELECT id, name, name_es, name_en, branch, obtain_order, unlock_req_es, unlock_req_en, icon_key
     FROM hero_classes
     ORDER BY CASE branch WHEN 'escudo' THEN 1 WHEN 'lanza' THEN 2 WHEN 'arco' THEN 3 END, obtain_order ASC;`
  );

  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    nameEs: r.name_es ?? r.name,
    nameEn: r.name_en ?? r.name,
    branch: r.branch as HeroBranch,
    obtainOrder: r.obtain_order,
    unlockReqEs: r.unlock_req_es,
    unlockReqEn: r.unlock_req_en,
    iconKey: r.icon_key as AssetKey,
  }));
}

export async function getHeroDetailById(heroId: string): Promise<HeroClassDetail | null> {
  const db = await getDatabase();

  // 1. Obtener la clase principal
  const heroRow = await db.getFirstAsync<HeroClassRow>(
    `SELECT id, name, name_es, name_en, branch, obtain_order, unlock_req_es, unlock_req_en, icon_key
     FROM hero_classes
     WHERE id = ?;`,
    [heroId]
  );

  if (!heroRow) {
    return null;
  }

  // 2. Obtener mapa de todos los héroes para resolver sharedWith
  const allHeroesRows = await db.getAllAsync<HeroClassRow>(
    `SELECT id, name, name_es, name_en, icon_key, branch FROM hero_classes;`
  );
  const heroMap = new Map<string, HeroSummary>();
  allHeroesRows.forEach((h) => {
    heroMap.set(h.id, {
      id: h.id,
      name: h.name,
      nameEs: h.name_es ?? h.name,
      nameEn: h.name_en ?? h.name,
      iconKey: h.icon_key as AssetKey,
      branch: h.branch as HeroBranch,
    });
  });

  // 3. Desbloqueos de slots de habilidad
  const unlockRows = await db.getAllAsync<SkillUsageUnlockRow>(
    `SELECT id, hero_id, slot_number, unlock_level
     FROM skill_usage_unlocks
     WHERE hero_id = ?
     ORDER BY slot_number ASC;`,
    [heroId]
  );

  const skillUsageUnlocks: SkillUsageUnlock[] = unlockRows.map((u) => ({
    id: u.id,
    heroId: u.hero_id,
    slotNumber: u.slot_number,
    unlockLevel: u.unlock_level,
  }));

  // 4. Set Skills
  const setSkillRows = await db.getAllAsync<SetSkillRow>(
    `SELECT id, hero_id, slot_order, unlock_level, name_es, name_en, desc_es, desc_en, unlock_req_es, unlock_req_en
     FROM set_skills
     WHERE hero_id = ?
     ORDER BY unlock_level ASC, slot_order ASC;`,
    [heroId]
  );

  const setSkills: SetSkill[] = setSkillRows.map((s) => ({
    id: s.id,
    heroId: s.hero_id,
    slotOrder: s.slot_order,
    unlockLevel: s.unlock_level,
    nameEs: s.name_es,
    nameEn: s.name_en,
    descEs: s.desc_es,
    descEn: s.desc_en,
    unlockReqEs: s.unlock_req_es,
    unlockReqEn: s.unlock_req_en,
  }));

  // 5. Class Skills
  const classSkillRows = await db.getAllAsync<ClassSkillRow>(
    `SELECT id, hero_id, skill_order, icon_key, name_es, name_en, desc_es, desc_en, unlock_req_es, unlock_req_en, training_es, training_en, xp_without_monkey, xp_with_monkey, shared_hero_ids
     FROM class_skills
     WHERE hero_id = ?
     ORDER BY skill_order ASC;`,
    [heroId]
  );

  const classSkills: ClassSkill[] = classSkillRows.map((cs) => {
    let parsedSharedIds: string[] = [];
    try {
      parsedSharedIds = JSON.parse(cs.shared_hero_ids || '[]');
    } catch {
      parsedSharedIds = [];
    }

    const sharedWith: HeroSummary[] = parsedSharedIds
      .map((id) => heroMap.get(id))
      .filter((h): h is HeroSummary => h !== undefined);

    return {
      id: cs.id,
      heroId: cs.hero_id,
      skillOrder: cs.skill_order,
      iconKey: cs.icon_key as AssetKey,
      nameEs: cs.name_es,
      nameEn: cs.name_en,
      descEs: cs.desc_es,
      descEn: cs.desc_en,
      unlockReqEs: cs.unlock_req_es,
      unlockReqEn: cs.unlock_req_en,
      trainingEs: cs.training_es,
      trainingEn: cs.training_en,
      xpWithoutMonkey: cs.xp_without_monkey,
      xpWithMonkey: cs.xp_with_monkey,
      sharedWith,
    };
  });

  return {
    id: heroRow.id,
    name: heroRow.name,
    branch: heroRow.branch as HeroBranch,
    obtainOrder: heroRow.obtain_order,
    unlockReqEs: heroRow.unlock_req_es,
    unlockReqEn: heroRow.unlock_req_en,
    iconKey: heroRow.icon_key as AssetKey,
    skillUsageUnlocks,
    setSkills,
    classSkills,
  };
}
