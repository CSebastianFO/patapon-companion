import { SQLiteDatabase } from 'expo-sqlite';
import { ALL_HERO_CLASSES, INITIAL_SKILL_USAGE_UNLOCKS, INITIAL_SET_SKILLS, INITIAL_CLASS_SKILLS } from '../data/heroes';
import { INITIAL_ENCHANTMENTS } from '../data/enchantments';
import { ALL_EQUIPMENT_CATEGORIES, INITIAL_EQUIPMENT_ITEMS } from '../data/equipment';

export async function seedDatabase(db: SQLiteDatabase): Promise<void> {
  // 1. Insertar Clases de Héroes
  for (const hero of ALL_HERO_CLASSES) {
    await db.runAsync(
      `INSERT OR REPLACE INTO hero_classes (id, name, name_es, name_en, branch, obtain_order, unlock_req_es, unlock_req_en, icon_key)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        hero.id,
        hero.name,
        hero.nameEs ?? hero.name,
        hero.nameEn ?? hero.name,
        hero.branch,
        hero.obtainOrder,
        hero.unlockReqEs,
        hero.unlockReqEn,
        hero.iconKey,
      ]
    );
  }

  // 2. Insertar Desbloqueos de Uso de Habilidades
  for (const unlock of INITIAL_SKILL_USAGE_UNLOCKS) {
    const unlockId = unlock.id || `${unlock.heroId}_slot_${unlock.slotNumber}`;
    await db.runAsync(
      `INSERT OR REPLACE INTO skill_usage_unlocks (id, hero_id, slot_number, unlock_level)
       VALUES (?, ?, ?, ?);`,
      [unlockId, unlock.heroId, unlock.slotNumber, unlock.unlockLevel]
    );
  }

  // 3. Insertar Set Skills
  for (const setSkill of INITIAL_SET_SKILLS) {
    await db.runAsync(
      `INSERT OR REPLACE INTO set_skills (id, hero_id, slot_order, unlock_level, name_es, name_en, desc_es, desc_en, unlock_req_es, unlock_req_en)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        setSkill.id,
        setSkill.heroId,
        setSkill.slotOrder,
        setSkill.unlockLevel,
        setSkill.nameEs,
        setSkill.nameEn,
        setSkill.descEs,
        setSkill.descEn,
        setSkill.unlockReqEs,
        setSkill.unlockReqEn,
      ]
    );
  }

  // 4. Insertar Class Skills (con shared_hero_ids en JSON)
  for (const classSkill of INITIAL_CLASS_SKILLS) {
    await db.runAsync(
      `INSERT OR REPLACE INTO class_skills (id, hero_id, skill_order, icon_key, name_es, name_en, desc_es, desc_en, unlock_req_es, unlock_req_en, training_es, training_en, xp_without_monkey, xp_with_monkey, shared_hero_ids)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        classSkill.id,
        classSkill.heroId,
        classSkill.skillOrder,
        classSkill.iconKey,
        classSkill.nameEs,
        classSkill.nameEn,
        classSkill.descEs,
        classSkill.descEn,
        classSkill.unlockReqEs,
        classSkill.unlockReqEn,
        classSkill.trainingEs,
        classSkill.trainingEn,
        classSkill.xpWithoutMonkey,
        classSkill.xpWithMonkey,
        JSON.stringify(classSkill.sharedHeroIds),
      ]
    );
  }

  // 5. Insertar Encantamientos
  for (const enc of INITIAL_ENCHANTMENTS) {
    await db.runAsync(
      `INSERT OR REPLACE INTO enchantments (id, equipment_type, sort_order, name_es, abbr_es, name_en, abbr_en, stats_es, stats_en, notes_es, notes_en)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        enc.id,
        enc.equipmentType,
        enc.sortOrder,
        enc.nameEs,
        enc.abbrEs,
        enc.nameEn,
        enc.abbrEn,
        enc.statsEs,
        enc.statsEn,
        enc.notesEs,
        enc.notesEn,
      ]
    );
  }

  // 6. Insertar Categorías de Equipamiento
  for (const cat of ALL_EQUIPMENT_CATEGORIES) {
    await db.runAsync(
      `INSERT OR REPLACE INTO equipment_categories (id, group_type, display_order, name_es, name_en, icon_key)
       VALUES (?, ?, ?, ?, ?, ?);`,
      [cat.id, cat.groupType, cat.displayOrder, cat.nameEs, cat.nameEn, cat.iconKey]
    );
  }

  // 7. Insertar Ítems de Equipamiento (con icon_key y equipable_hero_ids en JSON)
  for (const item of INITIAL_EQUIPMENT_ITEMS) {
    await db.runAsync(
      `INSERT OR REPLACE INTO equipment_items (id, category_id, rarity, rarity_order, name_es, name_en, stats_es, stats_en, effect_es, effect_en, icon_key, equipable_hero_ids)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        item.id,
        item.categoryId,
        item.rarity,
        item.rarityOrder,
        item.nameEs,
        item.nameEn,
        item.statsEs,
        item.statsEn,
        item.effectEs,
        item.effectEn,
        item.iconKey,
        JSON.stringify(item.equipableHeroIds),
      ]
    );
  }
}
