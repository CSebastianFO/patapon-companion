import { AssetKey } from './assets';
import { HeroBranch } from '../models/HeroClass';

export interface ClassNavigationItem {
  id: string;
  name: string;
  nameEs?: string;
  nameEn?: string;
  branch: HeroBranch;
  assetKey: AssetKey;
  route: string;
  order: number;
}

export interface EquipmentNavigationItem {
  id: string;
  classification: 'enchantment' | 'taterazay' | 'yarida' | 'yumiyacha' | 'defensive';
  nameEs: string;
  nameEn: string;
  assetKey: AssetKey;
  route: string;
  order: number;
}

export interface AdditionalNavigationItem {
  id: string;
  nameEs: string;
  nameEn: string;
  assetKey: AssetKey;
  route: string;
}

export interface SearchableItem {
  id: string;
  route: string;
  assetKey: AssetKey;
  nameEs: string;
  nameEn: string;
  parentSectionEs: string;
  parentSectionEn: string;
  // Búsqueda insensible a mayúsculas/acentos
  searchTerms: string[];
}

// 1. Clases de Patapon 3 (21 héroes en su orden oficial de obtención)
export const PATAPON3_CLASSES: ClassNavigationItem[] = [
  // Rama Escudo (7)
  { id: 'taterazay', name: 'Taterazay', branch: 'escudo', assetKey: 'hero-taterazay', route: '/patapon3/classes/taterazay', order: 1 },
  { id: 'tondenga', name: 'Tondenga', branch: 'escudo', assetKey: 'hero-tondenga', route: '/patapon3/classes/tondenga', order: 2 },
  { id: 'destrobo', name: 'Destrobo', branch: 'escudo', assetKey: 'hero-destrobo', route: '/patapon3/classes/destrobo', order: 3 },
  { id: 'guardira', name: 'Guardira', branch: 'escudo', assetKey: 'hero-guardira', route: '/patapon3/classes/guardira', order: 4 },
  { id: 'myamsar', name: 'Myamsar', branch: 'escudo', assetKey: 'hero-myamsar', route: '/patapon3/classes/myamsar', order: 5 },
  { id: 'bowmunk', name: 'Bowmunk', nameEs: 'Arcomunk', nameEn: 'Bowmunk', branch: 'escudo', assetKey: 'hero-bowmunk', route: '/patapon3/classes/bowmunk', order: 6 },
  { id: 'grenburr', name: 'Grenburr', branch: 'escudo', assetKey: 'hero-grenburr', route: '/patapon3/classes/grenburr', order: 7 },

  // Rama Lanza (7)
  { id: 'yarida', name: 'Yarida', branch: 'lanza', assetKey: 'hero-yarida', route: '/patapon3/classes/yarida', order: 1 },
  { id: 'kibadda', name: 'Kibadda', branch: 'lanza', assetKey: 'hero-kibadda', route: '/patapon3/classes/kibadda', order: 2 },
  { id: 'piekron', name: 'Piekron', branch: 'lanza', assetKey: 'hero-piekron', route: '/patapon3/classes/piekron', order: 3 },
  { id: 'cannassault', name: 'Cannassault', nameEs: 'Cañasalto', nameEn: 'Cannassault', branch: 'lanza', assetKey: 'hero-cannassault', route: '/patapon3/classes/cannassault', order: 4 },
  { id: 'pyokorider', name: 'Pyokorider', nameEs: 'Pyokojinete', nameEn: 'Pyokorider', branch: 'lanza', assetKey: 'hero-pyokorider', route: '/patapon3/classes/pyokorider', order: 5 },
  { id: 'wooyari', name: 'Wooyari', branch: 'lanza', assetKey: 'hero-wooyari', route: '/patapon3/classes/wooyari', order: 6 },
  { id: 'charibasa', name: 'Charibasa', nameEs: 'Carribasa', nameEn: 'Charibasa', branch: 'lanza', assetKey: 'hero-charibasa', route: '/patapon3/classes/charibasa', order: 7 },

  // Rama Arco (7)
  { id: 'yumiyacha', name: 'Yumiyacha', branch: 'arco', assetKey: 'hero-yumiyacha', route: '/patapon3/classes/yumiyacha', order: 1 },
  { id: 'wondabarappa', name: 'Wondabarappa', branch: 'arco', assetKey: 'hero-wondabarappa', route: '/patapon3/classes/wondabarappa', order: 2 },
  { id: 'pingrek', name: 'Pingrek', branch: 'arco', assetKey: 'hero-pingrek', route: '/patapon3/classes/pingrek', order: 3 },
  { id: 'alosson', name: 'Alosson', branch: 'arco', assetKey: 'hero-alosson', route: '/patapon3/classes/alosson', order: 4 },
  { id: 'oohoroc', name: 'Oohoroc', branch: 'arco', assetKey: 'hero-oohoroc', route: '/patapon3/classes/oohoroc', order: 5 },
  { id: 'jamsch', name: 'Jamsch', branch: 'arco', assetKey: 'hero-jamsch', route: '/patapon3/classes/jamsch', order: 6 },
  { id: 'cannogabang', name: 'Cannogabang', nameEs: 'Cañagabang', nameEn: 'Cannogabang', branch: 'arco', assetKey: 'hero-cannogabang', route: '/patapon3/classes/cannogabang', order: 7 },
];

// 2. Encantamientos (Página independiente dentro de Equipamiento)
export const ENCHANTMENTS_ITEM: EquipmentNavigationItem = {
  id: 'enchantments',
  classification: 'enchantment',
  nameEs: 'Encantamientos',
  nameEn: 'Enchantments',
  assetKey: 'eq-encantamientos',
  route: '/patapon3/equipment/enchantments',
  order: 0,
};

// 3. Categorías de Equipamiento (32 tipos organizados en 4 grupos oficiales)
export const EQUIPMENT_CATEGORIES: EquipmentNavigationItem[] = [
  // 1. Armas Clase Taterazay (9)
  { id: 'sword', classification: 'taterazay', nameEs: 'Espadas', nameEn: 'Swords', assetKey: 'eq-espada', route: '/patapon3/equipment/sword', order: 1 },
  { id: 'blade', classification: 'taterazay', nameEs: 'Sables', nameEn: 'Blades', assetKey: 'eq-sable', route: '/patapon3/equipment/blade', order: 2 },
  { id: 'arm', classification: 'taterazay', nameEs: 'Guantes', nameEn: 'Arms', assetKey: 'eq-brazo', route: '/patapon3/equipment/arm', order: 3 },
  { id: 'dagger', classification: 'taterazay', nameEs: 'Dagas', nameEn: 'Daggers', assetKey: 'eq-daga', route: '/patapon3/equipment/dagger', order: 4 },
  { id: 'shiv', classification: 'taterazay', nameEs: 'Navajas', nameEn: 'Shivs', assetKey: 'eq-cuchillo', route: '/patapon3/equipment/shiv', order: 5 },
  { id: 'greatsword', classification: 'taterazay', nameEs: 'Espadones', nameEn: 'Greatswords', assetKey: 'eq-espadon', route: '/patapon3/equipment/greatsword', order: 6 },
  { id: 'greatblade', classification: 'taterazay', nameEs: 'Gran Sables', nameEn: 'Greatblades', assetKey: 'eq-gran-sable', route: '/patapon3/equipment/greatblade', order: 7 },
  { id: 'axe', classification: 'taterazay', nameEs: 'Hachas', nameEn: 'Axes', assetKey: 'eq-hacha', route: '/patapon3/equipment/axe', order: 8 },
  { id: 'club', classification: 'taterazay', nameEs: 'Porras', nameEn: 'Clubs', assetKey: 'eq-garrote', route: '/patapon3/equipment/club', order: 9 },

  // 2. Armas Clase Yarida (3)
  { id: 'spear', classification: 'yarida', nameEs: 'Jabalinas', nameEn: 'Spears', assetKey: 'eq-lanza', route: '/patapon3/equipment/spear', order: 10 },
  { id: 'pike', classification: 'yarida', nameEs: 'Picas', nameEn: 'Pikes', assetKey: 'eq-pica', route: '/patapon3/equipment/pike', order: 11 },
  { id: 'halberd', classification: 'yarida', nameEs: 'Lanzas', nameEn: 'Halberds', assetKey: 'eq-alabarda', route: '/patapon3/equipment/halberd', order: 12 },

  // 3. Armas Clase Yumiyacha (11)
  { id: 'bow', classification: 'yumiyacha', nameEs: 'Arcos', nameEn: 'Bows', assetKey: 'eq-arco', route: '/patapon3/equipment/bow', order: 13 },
  { id: 'longbow', classification: 'yumiyacha', nameEs: 'Arcos Largos', nameEn: 'Longbows', assetKey: 'eq-arco-largo', route: '/patapon3/equipment/longbow', order: 14 },
  { id: 'crossbow', classification: 'yumiyacha', nameEs: 'Ballestas', nameEn: 'Crossbows', assetKey: 'eq-ballesta', route: '/patapon3/equipment/crossbow', order: 15 },
  { id: 'horn', classification: 'yumiyacha', nameEs: 'Tubas/Cuernos', nameEn: 'Horns', assetKey: 'eq-cuerno', route: '/patapon3/equipment/horn', order: 16 },
  { id: 'longhorn', classification: 'yumiyacha', nameEs: 'Gran Cuernos', nameEn: 'Longhorns', assetKey: 'eq-cuerno-largo', route: '/patapon3/equipment/longhorn', order: 17 },
  { id: 'twinhorn', classification: 'yumiyacha', nameEs: 'Cuernos Dobles', nameEn: 'Twinhorns', assetKey: 'eq-doble-cuerno', route: '/patapon3/equipment/twinhorn', order: 18 },
  { id: 'staff', classification: 'yumiyacha', nameEs: 'Bastones', nameEn: 'Staves', assetKey: 'eq-baculo', route: '/patapon3/equipment/staff', order: 19 },
  { id: 'scepter', classification: 'yumiyacha', nameEs: 'Cetros', nameEn: 'Scepters', assetKey: 'eq-cetro', route: '/patapon3/equipment/scepter', order: 20 },
  { id: 'cannon', classification: 'yumiyacha', nameEs: 'Cañones', nameEn: 'Cannons', assetKey: 'eq-canon', route: '/patapon3/equipment/cannon', order: 21 },
  { id: 'howitzer', classification: 'yumiyacha', nameEs: 'Obuses', nameEn: 'Howitzers', assetKey: 'eq-obus', route: '/patapon3/equipment/howitzer', order: 22 },
  { id: 'laser', classification: 'yumiyacha', nameEs: 'Láseres', nameEn: 'Lasers', assetKey: 'eq-laser', route: '/patapon3/equipment/laser', order: 23 },

  // 4. Equipamiento Defensivo (9)
  { id: 'helmet', classification: 'defensive', nameEs: 'Cascos', nameEn: 'Helmets', assetKey: 'eq-casco', route: '/patapon3/equipment/helmet', order: 24 },
  { id: 'shield', classification: 'defensive', nameEs: 'Escudos', nameEn: 'Shields', assetKey: 'eq-escudo', route: '/patapon3/equipment/shield', order: 25 },
  { id: 'greatshield', classification: 'defensive', nameEs: 'Pavéses', nameEn: 'Greatshields', assetKey: 'eq-escudo-grande', route: '/patapon3/equipment/greatshield', order: 26 },
  { id: 'shoulderguard', classification: 'defensive', nameEs: 'Hombreras', nameEn: 'Shoulderguards', assetKey: 'eq-hombrera', route: '/patapon3/equipment/shoulderguard', order: 27 },
  { id: 'cape', classification: 'defensive', nameEs: 'Alas', nameEn: 'Capes', assetKey: 'eq-capa', route: '/patapon3/equipment/cape', order: 28 },
  { id: 'shoe', classification: 'defensive', nameEs: 'Botas', nameEn: 'Shoes', assetKey: 'eq-calzado', route: '/patapon3/equipment/shoe', order: 29 },
  { id: 'horse', classification: 'defensive', nameEs: 'Caballos', nameEn: 'Horses', assetKey: 'eq-caballo', route: '/patapon3/equipment/horse', order: 30 },
  { id: 'warhorse', classification: 'defensive', nameEs: 'Caballos de Batalla', nameEn: 'Warhorses', assetKey: 'eq-caballo-guerra', route: '/patapon3/equipment/warhorse', order: 31 },
  { id: 'chariot', classification: 'defensive', nameEs: 'Carros', nameEn: 'Chariots', assetKey: 'eq-carro', route: '/patapon3/equipment/chariot', order: 32 },
];

// 4. Elementos Adicionales
export const ADDITIONAL_ITEMS: AdditionalNavigationItem[] = [
  {
    id: 'tips',
    nameEs: 'Tips',
    nameEn: 'Tips',
    assetKey: 'icon-tips',
    route: '/patapon3/additional/tips',
  },
];

// Helper para normalizar texto eliminando diacríticos
export function normalizeSearchString(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Registro de las 42 páginas finales con resultado para el buscador global:
 * - 21 Clases
 * - 1 Encantamientos
 * - 19 Tipos de equipamiento
 * - 1 Tips
 */
export const GLOBAL_SEARCH_ITEMS: SearchableItem[] = [
  // 21 Clases
  ...PATAPON3_CLASSES.map((c) => ({
    id: `class-${c.id}`,
    route: c.route,
    assetKey: c.assetKey,
    nameEs: c.name,
    nameEn: c.name,
    parentSectionEs: 'Clases',
    parentSectionEn: 'Classes',
    searchTerms: [
      normalizeSearchString(c.name),
      normalizeSearchString(c.id),
      'clase',
      'class',
      c.branch === 'escudo' ? 'escudo' : c.branch === 'lanza' ? 'lanza' : 'arco',
      c.branch === 'escudo' ? 'shield' : c.branch === 'lanza' ? 'spear' : 'bow',
    ],
  })),

  // 1 Encantamientos
  {
    id: 'eq-enchantments',
    route: ENCHANTMENTS_ITEM.route,
    assetKey: ENCHANTMENTS_ITEM.assetKey,
    nameEs: ENCHANTMENTS_ITEM.nameEs,
    nameEn: ENCHANTMENTS_ITEM.nameEn,
    parentSectionEs: 'Equipamiento',
    parentSectionEn: 'Equipment',
    searchTerms: [
      normalizeSearchString(ENCHANTMENTS_ITEM.nameEs),
      normalizeSearchString(ENCHANTMENTS_ITEM.nameEn),
      'encantamiento',
      'enchantment',
      'magia',
      'magic',
    ],
  },

  // 21 Categorías de equipamiento
  ...EQUIPMENT_CATEGORIES.map((eq) => ({
    id: `eq-${eq.id}`,
    route: eq.route,
    assetKey: eq.assetKey,
    nameEs: eq.nameEs,
    nameEn: eq.nameEn,
    parentSectionEs: 'Equipamiento',
    parentSectionEn: 'Equipment',
    searchTerms: [
      normalizeSearchString(eq.nameEs),
      normalizeSearchString(eq.nameEn),
      normalizeSearchString(eq.id),
      eq.classification === 'defensive' ? 'armadura' : 'arma',
      eq.classification === 'defensive' ? 'armor' : 'weapon',
      eq.classification,
    ],
  })),

  // 1 Tips
  {
    id: 'add-tips',
    route: '/patapon3/additional/tips',
    assetKey: 'icon-tips',
    nameEs: 'Tips',
    nameEn: 'Tips',
    parentSectionEs: 'Adicional',
    parentSectionEn: 'Additional',
    searchTerms: [
      'tips',
      'consejos',
      'guia',
      'guide',
      'arbol',
      'tree',
      'evolucion',
      'evolution',
      'adicional',
      'additional',
    ],
  },
];
