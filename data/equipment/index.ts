import { WEAPON_CATEGORIES, ALL_WEAPON_ITEMS } from './weapons';
import { DEFENSIVE_CATEGORIES, ALL_DEFENSIVE_ITEMS } from './defensiveEquipment';
import { EquipmentCategory, EquipmentItemSeed } from '../../models/Equipment';

export const ALL_EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  ...WEAPON_CATEGORIES,
  ...DEFENSIVE_CATEGORIES,
];

export const INITIAL_EQUIPMENT_ITEMS: EquipmentItemSeed[] = [
  ...ALL_WEAPON_ITEMS,
  ...ALL_DEFENSIVE_ITEMS,
];
