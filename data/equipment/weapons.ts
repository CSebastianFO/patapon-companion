import { EquipmentCategory } from '../../models/Equipment';
import { TATERAZAY_WEAPONS_ITEMS } from './taterazayWeapons';
import { YARIDA_WEAPONS_ITEMS } from './yaridaWeapons';
import { YUMIYACHA_WEAPONS_ITEMS } from './yumiyachaWeapons';

export { TATERAZAY_WEAPONS_ITEMS } from './taterazayWeapons';
export { YARIDA_WEAPONS_ITEMS } from './yaridaWeapons';
export { YUMIYACHA_WEAPONS_ITEMS } from './yumiyachaWeapons';

export const ALL_WEAPON_ITEMS = [
  ...TATERAZAY_WEAPONS_ITEMS,
  ...YARIDA_WEAPONS_ITEMS,
  ...YUMIYACHA_WEAPONS_ITEMS,
];

export const WEAPON_CATEGORIES: EquipmentCategory[] = [
  // 1. Armas Clase Taterazay (9)
  { id: 'sword', groupType: 'taterazay', displayOrder: 1, nameEs: 'Espadas', nameEn: 'Swords', iconKey: 'eq-espada' },
  { id: 'blade', groupType: 'taterazay', displayOrder: 2, nameEs: 'Sables', nameEn: 'Blades', iconKey: 'eq-sable' },
  { id: 'arm', groupType: 'taterazay', displayOrder: 3, nameEs: 'Brazos', nameEn: 'Arms', iconKey: 'eq-brazo' },
  { id: 'dagger', groupType: 'taterazay', displayOrder: 4, nameEs: 'Dagas', nameEn: 'Daggers', iconKey: 'eq-daga' },
  { id: 'shiv', groupType: 'taterazay', displayOrder: 5, nameEs: 'Cuchillos', nameEn: 'Shivs', iconKey: 'eq-cuchillo' },
  { id: 'greatsword', groupType: 'taterazay', displayOrder: 6, nameEs: 'Espadones', nameEn: 'Greatswords', iconKey: 'eq-espadon' },
  { id: 'greatblade', groupType: 'taterazay', displayOrder: 7, nameEs: 'Grandes Sables', nameEn: 'Greatblades', iconKey: 'eq-gran-sable' },
  { id: 'axe', groupType: 'taterazay', displayOrder: 8, nameEs: 'Hachas', nameEn: 'Axes', iconKey: 'eq-hacha' },
  { id: 'club', groupType: 'taterazay', displayOrder: 9, nameEs: 'Garrotes y Mazas', nameEn: 'Clubs', iconKey: 'eq-garrote' },

  // 2. Armas Clase Yarida (3)
  { id: 'spear', groupType: 'yarida', displayOrder: 10, nameEs: 'Lanzas', nameEn: 'Spears', iconKey: 'eq-lanza' },
  { id: 'pike', groupType: 'yarida', displayOrder: 11, nameEs: 'Picas', nameEn: 'Pikes', iconKey: 'eq-pica' },
  { id: 'halberd', groupType: 'yarida', displayOrder: 12, nameEs: 'Alabardas', nameEn: 'Halberds', iconKey: 'eq-alabarda' },

  // 3. Armas Clase Yumiyacha (11)
  { id: 'bow', groupType: 'yumiyacha', displayOrder: 13, nameEs: 'Arcos', nameEn: 'Bows', iconKey: 'eq-arco' },
  { id: 'longbow', groupType: 'yumiyacha', displayOrder: 14, nameEs: 'Arcos Largos', nameEn: 'Longbows', iconKey: 'eq-arco-largo' },
  { id: 'crossbow', groupType: 'yumiyacha', displayOrder: 15, nameEs: 'Ballestas', nameEn: 'Crossbows', iconKey: 'eq-ballesta' },
  { id: 'horn', groupType: 'yumiyacha', displayOrder: 16, nameEs: 'Cuernos', nameEn: 'Horns', iconKey: 'eq-cuerno' },
  { id: 'longhorn', groupType: 'yumiyacha', displayOrder: 17, nameEs: 'Cuernos Largos', nameEn: 'Longhorns', iconKey: 'eq-cuerno-largo' },
  { id: 'twinhorn', groupType: 'yumiyacha', displayOrder: 18, nameEs: 'Dobles Cuernos', nameEn: 'Twinhorns', iconKey: 'eq-doble-cuerno' },
  { id: 'staff', groupType: 'yumiyacha', displayOrder: 19, nameEs: 'Báculos', nameEn: 'Staves', iconKey: 'eq-baculo' },
  { id: 'scepter', groupType: 'yumiyacha', displayOrder: 20, nameEs: 'Cetros', nameEn: 'Scepters', iconKey: 'eq-cetro' },
  { id: 'cannon', groupType: 'yumiyacha', displayOrder: 21, nameEs: 'Cañones', nameEn: 'Cannons', iconKey: 'eq-canon' },
  { id: 'howitzer', groupType: 'yumiyacha', displayOrder: 22, nameEs: 'Obuses', nameEn: 'Howitzers', iconKey: 'eq-obus' },
  { id: 'laser', groupType: 'yumiyacha', displayOrder: 23, nameEs: 'Láseres', nameEn: 'Lasers', iconKey: 'eq-laser' },
];
