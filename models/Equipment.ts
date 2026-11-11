import { AssetKey } from '../constants/assets';
import { HeroSummary } from './HeroClass';

export type EquipmentRarity = 'common' | 'enchanted' | 'unique' | 'super-unique' | 'ultimate';
export type EquipmentGroup = 'taterazay' | 'yarida' | 'yumiyacha' | 'defensive';

export interface EquipmentCategory {
  id: string;
  groupType: EquipmentGroup;
  displayOrder: number;
  nameEs: string;
  nameEn: string;
  iconKey: AssetKey;
}

export interface EquipmentItem {
  id: string;
  categoryId: string;
  rarity: EquipmentRarity;
  rarityOrder: number;
  nameEs: string;
  nameEn: string;
  statsEs: string;
  statsEn: string;
  effectEs: string;
  effectEn: string;
  iconKey: AssetKey;
  equipableHeroes: HeroSummary[];
}

// Interfaz para datos de semilla (donde equipableHeroes se provee como lista de IDs de héroes)
export interface EquipmentItemSeed {
  id: string;
  categoryId: string;
  rarity: EquipmentRarity;
  rarityOrder: number;
  nameEs: string;
  nameEn: string;
  statsEs: string;
  statsEn: string;
  effectEs: string;
  effectEn: string;
  iconKey: AssetKey;
  equipableHeroIds: string[];
}
