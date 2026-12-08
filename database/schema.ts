export const CURRENT_SEED_VERSION = '3.1.0';

export const CREATE_TABLES_SQL = `
  CREATE TABLE IF NOT EXISTS db_meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS hero_classes (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    name_es TEXT,
    name_en TEXT,
    branch TEXT NOT NULL,
    obtain_order INTEGER NOT NULL,
    unlock_req_es TEXT NOT NULL,
    unlock_req_en TEXT NOT NULL,
    icon_key TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS skill_usage_unlocks (
    id TEXT PRIMARY KEY,
    hero_id TEXT NOT NULL,
    slot_number INTEGER NOT NULL,
    unlock_level INTEGER NOT NULL,
    FOREIGN KEY (hero_id) REFERENCES hero_classes(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS set_skills (
    id TEXT PRIMARY KEY,
    hero_id TEXT NOT NULL,
    slot_order INTEGER NOT NULL,
    unlock_level INTEGER NOT NULL,
    name_es TEXT NOT NULL,
    name_en TEXT NOT NULL,
    desc_es TEXT NOT NULL,
    desc_en TEXT NOT NULL,
    unlock_req_es TEXT NOT NULL,
    unlock_req_en TEXT NOT NULL,
    FOREIGN KEY (hero_id) REFERENCES hero_classes(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS class_skills (
    id TEXT PRIMARY KEY,
    hero_id TEXT NOT NULL,
    skill_order INTEGER NOT NULL,
    icon_key TEXT NOT NULL,
    name_es TEXT NOT NULL,
    name_en TEXT NOT NULL,
    desc_es TEXT NOT NULL,
    desc_en TEXT NOT NULL,
    unlock_req_es TEXT NOT NULL,
    unlock_req_en TEXT NOT NULL,
    training_es TEXT NOT NULL,
    training_en TEXT NOT NULL,
    xp_without_monkey TEXT NOT NULL,
    xp_with_monkey TEXT NOT NULL,
    shared_hero_ids TEXT NOT NULL,
    FOREIGN KEY (hero_id) REFERENCES hero_classes(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS enchantments (
    id TEXT PRIMARY KEY,
    equipment_type TEXT NOT NULL,
    sort_order INTEGER NOT NULL,
    name_es TEXT NOT NULL,
    abbr_es TEXT NOT NULL,
    name_en TEXT NOT NULL,
    abbr_en TEXT NOT NULL,
    stats_es TEXT NOT NULL,
    stats_en TEXT NOT NULL,
    notes_es TEXT NOT NULL,
    notes_en TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS equipment_categories (
    id TEXT PRIMARY KEY,
    group_type TEXT NOT NULL,
    display_order INTEGER NOT NULL,
    name_es TEXT NOT NULL,
    name_en TEXT NOT NULL,
    icon_key TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS equipment_items (
    id TEXT PRIMARY KEY,
    category_id TEXT NOT NULL,
    rarity TEXT NOT NULL,
    rarity_order INTEGER NOT NULL,
    name_es TEXT NOT NULL,
    name_en TEXT NOT NULL,
    stats_es TEXT NOT NULL,
    stats_en TEXT NOT NULL,
    effect_es TEXT NOT NULL,
    effect_en TEXT NOT NULL,
    icon_key TEXT NOT NULL,
    equipable_hero_ids TEXT NOT NULL,
    FOREIGN KEY (category_id) REFERENCES equipment_categories(id) ON DELETE CASCADE
  );
`;

export const DROP_DATA_TABLES_SQL = `
  DROP TABLE IF EXISTS equipment_items;
  DROP TABLE IF EXISTS equipment_categories;
  DROP TABLE IF EXISTS enchantments;
  DROP TABLE IF EXISTS class_skills;
  DROP TABLE IF EXISTS set_skills;
  DROP TABLE IF EXISTS skill_usage_unlocks;
  DROP TABLE IF EXISTS hero_classes;
`;

export const CLEAR_TABLES_SQL = `
  DELETE FROM equipment_items;
  DELETE FROM equipment_categories;
  DELETE FROM enchantments;
  DELETE FROM class_skills;
  DELETE FROM set_skills;
  DELETE FROM skill_usage_unlocks;
  DELETE FROM hero_classes;
`;
