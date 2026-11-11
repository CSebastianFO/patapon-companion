import { getDatabase } from '../db';
import { Enchantment } from '../../models/Enchantment';
import {
  EquipmentCategory,
  EquipmentItem,
  EquipmentRarity,
  EquipmentGroup,
} from '../../models/Equipment';
import { HeroSummary, HeroBranch } from '../../models/HeroClass';
import { AssetKey } from '../../constants/assets';

interface EnchantmentRow {
  id: string;
  equipment_type: string;
  sort_order: number;
  name_es: string;
  abbr_es: string;
  name_en: string;
  abbr_en: string;
  stats_es: string;
  stats_en: string;
  notes_es: string;
  notes_en: string;
}

interface EquipmentCategoryRow {
  id: string;
  group_type: string;
  display_order: number;
  name_es: string;
  name_en: string;
  icon_key: string;
}

interface EquipmentItemRow {
  id: string;
  category_id: string;
  rarity: string;
  rarity_order: number;
  name_es: string;
  name_en: string;
  stats_es: string;
  stats_en: string;
  effect_es: string;
  effect_en: string;
  icon_key: string;
  equipable_hero_ids: string;
}

export interface EquipmentRarityGroup {
  rarity: EquipmentRarity;
  rarityOrder: number;
  items: EquipmentItem[];
}

export async function getAllEnchantments(): Promise<Enchantment[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<EnchantmentRow>(
    `SELECT id, equipment_type, sort_order, name_es, abbr_es, name_en, abbr_en, stats_es, stats_en, notes_es, notes_en
     FROM enchantments
     ORDER BY sort_order ASC;`
  );

  return rows.map((r) => ({
    id: r.id,
    equipmentType: r.equipment_type as 'offensive' | 'defensive',
    sortOrder: r.sort_order,
    nameEs: r.name_es,
    abbrEs: r.abbr_es,
    nameEn: r.name_en,
    abbrEn: r.abbr_en,
    statsEs: r.stats_es,
    statsEn: r.stats_en,
    notesEs: r.notes_es,
    notesEn: r.notes_en,
  }));
}

export async function getAllEquipmentCategories(): Promise<EquipmentCategory[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<EquipmentCategoryRow>(
    `SELECT id, group_type, display_order, name_es, name_en, icon_key
     FROM equipment_categories
     ORDER BY display_order ASC;`
  );

  return rows.map((r) => ({
    id: r.id,
    groupType: r.group_type as EquipmentGroup,
    displayOrder: r.display_order,
    nameEs: r.name_es,
    nameEn: r.name_en,
    iconKey: r.icon_key as AssetKey,
  }));
}

export async function getEquipmentCategoryById(categoryId: string): Promise<EquipmentCategory | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<EquipmentCategoryRow>(
    `SELECT id, group_type, display_order, name_es, name_en, icon_key
     FROM equipment_categories
     WHERE id = ?;`,
    [categoryId]
  );

  if (!row) return null;

  return {
    id: row.id,
    groupType: row.group_type as EquipmentGroup,
    displayOrder: row.display_order,
    nameEs: row.name_es,
    nameEn: row.name_en,
    iconKey: row.icon_key as AssetKey,
  };
}

export async function getEquipmentByCategoryGrouped(
  categoryId: string
): Promise<EquipmentRarityGroup[]> {
  const db = await getDatabase();

  // 1. Obtener mapa de héroes para resolver equipable_hero_ids
  const heroRows = await db.getAllAsync<{ id: string; name: string; icon_key: string; branch: string }>(
    `SELECT id, name, icon_key, branch FROM hero_classes;`
  );
  const heroMap = new Map<string, HeroSummary>();
  heroRows.forEach((h) => {
    heroMap.set(h.id, {
      id: h.id,
      name: h.name,
      iconKey: h.icon_key as AssetKey,
      branch: h.branch as HeroBranch,
    });
  });

  // 2. Obtener los ítems de la categoría
  const itemRows = await db.getAllAsync<EquipmentItemRow>(
    `SELECT id, category_id, rarity, rarity_order, name_es, name_en, stats_es, stats_en, effect_es, effect_en, icon_key, equipable_hero_ids
     FROM equipment_items
     WHERE category_id = ?
     ORDER BY rarity_order ASC, name_es ASC;`,
    [categoryId]
  );

  // 3. Agrupar por rareza (5 rarezas oficiales)
  const rarityOrderMap: Record<EquipmentRarity, number> = {
    common: 1,
    enchanted: 2,
    unique: 3,
    'super-unique': 4,
    ultimate: 5,
  };

  const groupsMap = new Map<EquipmentRarity, EquipmentItem[]>();

  for (const r of ['common', 'enchanted', 'unique', 'super-unique', 'ultimate'] as EquipmentRarity[]) {
    groupsMap.set(r, []);
  }

  for (const row of itemRows) {
    let heroIds: string[] = [];
    try {
      heroIds = JSON.parse(row.equipable_hero_ids || '[]');
    } catch {
      heroIds = [];
    }

    const equipableHeroes: HeroSummary[] = heroIds
      .map((id) => heroMap.get(id))
      .filter((h): h is HeroSummary => h !== undefined);

    const item: EquipmentItem = {
      id: row.id,
      categoryId: row.category_id,
      rarity: row.rarity as EquipmentRarity,
      rarityOrder: row.rarity_order,
      nameEs: row.name_es,
      nameEn: row.name_en,
      statsEs: row.stats_es,
      statsEn: row.stats_en,
      effectEs: row.effect_es,
      effectEn: row.effect_en,
      iconKey: (row.icon_key || 'eq-espada') as AssetKey,
      equipableHeroes,
    };

    const group = groupsMap.get(item.rarity);
    if (group) {
      group.push(item);
    }
  }

  const result: EquipmentRarityGroup[] = [];
  groupsMap.forEach((items, rarity) => {
    // Solo incluir grupos con ítems
    if (items.length > 0) {
      result.push({
        rarity,
        rarityOrder: rarityOrderMap[rarity],
        items,
      });
    }
  });

  return result.sort((a, b) => a.rarityOrder - b.rarityOrder);
}
