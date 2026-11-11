/**
 * Programmatic Data Integrity & Audit Script for Patapon Companion
 */
import { ALL_HERO_CLASSES, INITIAL_SKILL_USAGE_UNLOCKS, INITIAL_SET_SKILLS, INITIAL_CLASS_SKILLS } from '../data/heroes';
import { ALL_EQUIPMENT_CATEGORIES, INITIAL_EQUIPMENT_ITEMS } from '../data/equipment';
import { INITIAL_ENCHANTMENTS } from '../data/enchantments';
import { ASSET_FILE_PATHS, getAssetFilePath } from '../constants/assets';
import { PATAPON3_CLASSES, EQUIPMENT_CATEGORIES } from '../constants/navigationIndex';

interface AuditResult {
  passed: boolean;
  errors: string[];
  warnings: string[];
  summary: Record<string, any>;
}

function checkUniqueIds<T extends { id: string }>(
  collectionName: string,
  items: T[],
  errors: string[]
): Set<string> {
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const item of items) {
    if (!item.id || item.id.trim() === '') {
      errors.push(`[${collectionName}] Se encontró un elemento sin ID.`);
    } else if (seen.has(item.id)) {
      duplicates.push(item.id);
      errors.push(`[${collectionName}] ID DUPLICADO DETECTADO: '${item.id}'`);
    } else {
      seen.add(item.id);
    }
  }
  if (duplicates.length > 0) {
    console.error(`  [!] ERROR: Se detectaron ${duplicates.length} IDs duplicados en ${collectionName}:`, duplicates);
  }
  return seen;
}

export function runAudit(): AuditResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const summary: Record<string, any> = {};

  console.log('====================================================');
  console.log('PATAPON 3 COMPANION - AUDITORÍA DE INTEGRIDAD DE DATOS');
  console.log('====================================================\n');

  // Orden oficial esperado según Wiki de Patapon 3
  const expectedOrders: Record<string, number> = {
    // Rama Escudo (1 al 7)
    taterazay: 1,
    tondenga: 2,
    destrobo: 3,
    guardira: 4,
    myamsar: 5,
    bowmunk: 6,
    grenburr: 7,
    // Rama Lanza (1 al 7)
    yarida: 1,
    kibadda: 2,
    piekron: 3,
    cannassault: 4,
    pyokorider: 5,
    wooyari: 6,
    charibasa: 7,
    // Rama Arco (1 al 7)
    yumiyacha: 1,
    wondabarappa: 2,
    pingrek: 3,
    alosson: 4,
    oohoroc: 5,
    jamsch: 6,
    cannogabang: 7,
  };

  // 1. CLASES DE HÉROES
  console.log(`[1] Verificando Clases de Héroes (${ALL_HERO_CLASSES.length}/21)...`);
  const heroIds = checkUniqueIds('hero_classes', ALL_HERO_CLASSES, errors);
  summary.totalHeroClasses = ALL_HERO_CLASSES.length;

  if (ALL_HERO_CLASSES.length !== 21) {
    errors.push(`Se esperaban exactamente 21 clases, pero se encontraron ${ALL_HERO_CLASSES.length}.`);
  }

  const shieldHeroes = ALL_HERO_CLASSES.filter((h) => h.branch === 'escudo');
  const spearHeroes = ALL_HERO_CLASSES.filter((h) => h.branch === 'lanza');
  const bowHeroes = ALL_HERO_CLASSES.filter((h) => h.branch === 'arco');

  summary.shieldCount = shieldHeroes.length;
  summary.spearCount = spearHeroes.length;
  summary.bowCount = bowHeroes.length;

  if (shieldHeroes.length !== 7) errors.push(`Rama Escudo tiene ${shieldHeroes.length} clases (esperadas: 7).`);
  if (spearHeroes.length !== 7) errors.push(`Rama Lanza tiene ${spearHeroes.length} clases (esperadas: 7).`);
  if (bowHeroes.length !== 7) errors.push(`Rama Arco tiene ${bowHeroes.length} clases (esperadas: 7).`);

  // Validar orden oficial de obtención (1 al 7 en cada rama)
  for (const hero of ALL_HERO_CLASSES) {
    const expected = expectedOrders[hero.id];
    if (hero.obtainOrder !== expected) {
      errors.push(`Hero '${hero.id}' tiene obtainOrder incorrecto: ${hero.obtainOrder} (esperado: ${expected}).`);
    }
  }

  // Validar coincidencia con PATAPON3_CLASSES de navegación
  for (const navHero of PATAPON3_CLASSES) {
    if (!heroIds.has(navHero.id)) {
      errors.push(`Clase del índice de navegación '${navHero.id}' no existe en ALL_HERO_CLASSES.`);
    }
    const expected = expectedOrders[navHero.id];
    if (navHero.order !== expected) {
      errors.push(`Navegación '${navHero.id}' tiene order incorrecto: ${navHero.order} (esperado: ${expected}).`);
    }
  }

  // Validar campos de clases
  for (const hero of ALL_HERO_CLASSES) {
    if (!hero.name || hero.name.trim() === '') errors.push(`Hero ${hero.id} tiene nombre vacío.`);
    if (!hero.unlockReqEs || hero.unlockReqEs.trim() === '') errors.push(`Hero ${hero.id} tiene unlockReqEs vacío.`);
    if (!hero.unlockReqEn || hero.unlockReqEn.trim() === '') errors.push(`Hero ${hero.id} tiene unlockReqEn vacío.`);
    if (!getAssetFilePath(hero.iconKey)) errors.push(`Hero ${hero.id} tiene iconKey sin ruta válida: ${hero.iconKey}`);
  }

  // 2. SKILL USAGE UNLOCKS
  summary.totalSkillUsageUnlocks = INITIAL_SKILL_USAGE_UNLOCKS.length;
  console.log(`[2] Verificando Skill Usage Unlocks (${INITIAL_SKILL_USAGE_UNLOCKS.length})...`);
  checkUniqueIds('skill_usage_unlocks', INITIAL_SKILL_USAGE_UNLOCKS, errors);

  for (const su of INITIAL_SKILL_USAGE_UNLOCKS) {
    if (!heroIds.has(su.heroId)) {
      errors.push(`SkillUsage ${su.id} hace referencia a heroId inválido: ${su.heroId}`);
    }
    if (su.slotNumber < 1 || su.slotNumber > 6) {
      errors.push(`SkillUsage ${su.id} tiene slotNumber fuera de rango (1-6): ${su.slotNumber}`);
    }
    if (su.unlockLevel < 1 || su.unlockLevel > 32) {
      errors.push(`SkillUsage ${su.id} tiene unlockLevel inusual: ${su.unlockLevel}`);
    }
  }

  // 3. SET SKILLS
  summary.totalSetSkills = INITIAL_SET_SKILLS.length;
  console.log(`[3] Verificando Set Skills (${INITIAL_SET_SKILLS.length})...`);
  checkUniqueIds('set_skills', INITIAL_SET_SKILLS, errors);

  for (const ss of INITIAL_SET_SKILLS) {
    if (!heroIds.has(ss.heroId)) {
      errors.push(`SetSkill ${ss.id} hace referencia a heroId inválido: ${ss.heroId}`);
    }
    if (!ss.nameEs || !ss.nameEn) errors.push(`SetSkill ${ss.id} tiene nombre bilingüe incompleto.`);
    if (!ss.descEs || !ss.descEn) errors.push(`SetSkill ${ss.id} tiene descripción bilingüe incompleta.`);
    if (!ss.unlockReqEs || !ss.unlockReqEn) errors.push(`SetSkill ${ss.id} tiene unlockReq bilingüe incompleto.`);
  }

  // 4. CLASS SKILLS & SHARED HERO IDS
  summary.totalClassSkills = INITIAL_CLASS_SKILLS.length;
  console.log(`[4] Verificando Class Skills (${INITIAL_CLASS_SKILLS.length})...`);
  checkUniqueIds('class_skills', INITIAL_CLASS_SKILLS, errors);

  for (const cs of INITIAL_CLASS_SKILLS) {
    if (!heroIds.has(cs.heroId)) {
      errors.push(`ClassSkill ${cs.id} hace referencia a heroId inválido: ${cs.heroId}`);
    }
    if (!cs.iconKey) errors.push(`ClassSkill ${cs.id} no tiene iconKey.`);
    if (!cs.nameEs || !cs.nameEn) errors.push(`ClassSkill ${cs.id} tiene nombre bilingüe incompleto.`);
    if (!cs.unlockReqEs || !cs.unlockReqEn) errors.push(`ClassSkill ${cs.id} tiene unlockReq bilingüe incompleto.`);
    if (!cs.trainingEs || !cs.trainingEn) errors.push(`ClassSkill ${cs.id} tiene training bilingüe incompleto.`);
    if (!cs.descEs || !cs.descEn) errors.push(`ClassSkill ${cs.id} tiene descripción bilingüe incompleta.`);
    if (!cs.xpWithoutMonkey || !cs.xpWithMonkey) errors.push(`ClassSkill ${cs.id} tiene XP incompleta.`);

    // Validar sharedHeroIds
    if (cs.sharedHeroIds && cs.sharedHeroIds.length > 0) {
      for (const shId of cs.sharedHeroIds) {
        if (!heroIds.has(shId)) {
          errors.push(`ClassSkill ${cs.id} comparte con heroId inexistente: ${shId}`);
        }
      }
    }
  }

  // 5. CATEGORÍAS DE EQUIPAMIENTO
  console.log(`[5] Verificando Categorías de Equipamiento (${ALL_EQUIPMENT_CATEGORIES.length}/32)...`);
  const categoryIds = checkUniqueIds('equipment_categories', ALL_EQUIPMENT_CATEGORIES, errors);
  summary.totalCategories = ALL_EQUIPMENT_CATEGORIES.length;

  if (ALL_EQUIPMENT_CATEGORIES.length !== 32) {
    errors.push(`Se esperaban 32 categorías, se encontraron ${ALL_EQUIPMENT_CATEGORIES.length}.`);
  }

  const validGroupTypes = new Set(['taterazay', 'yarida', 'yumiyacha', 'defensive']);

  for (const cat of ALL_EQUIPMENT_CATEGORIES) {
    if (!validGroupTypes.has(cat.groupType)) {
      errors.push(`Categoría '${cat.id}' tiene groupType inválido: ${cat.groupType}`);
    }
    if (!getAssetFilePath(cat.iconKey)) {
      errors.push(`Categoría ${cat.id} tiene iconKey sin ruta válida: ${cat.iconKey}`);
    }
  }

  // Comprobar coincidencia con navegación
  if (EQUIPMENT_CATEGORIES.length !== 32) {
    errors.push(`Se esperaban 32 categorías en EQUIPMENT_CATEGORIES de navegación, se encontraron ${EQUIPMENT_CATEGORIES.length}.`);
  }
  for (const navCat of EQUIPMENT_CATEGORIES) {
    if (!categoryIds.has(navCat.id)) {
      errors.push(`Categoría de navegación '${navCat.id}' no existe en ALL_EQUIPMENT_CATEGORIES.`);
    }
  }

  // 6. ÍTEMS DE EQUIPAMIENTO
  summary.totalEquipmentItems = INITIAL_EQUIPMENT_ITEMS.length;
  console.log(`[6] Verificando Ítems de Equipamiento (${INITIAL_EQUIPMENT_ITEMS.length})...`);
  checkUniqueIds('equipment_items', INITIAL_EQUIPMENT_ITEMS, errors);

  const itemsByCategory: Record<string, number> = {};
  const itemsByRarity: Record<string, number> = {
    common: 0,
    enchanted: 0,
    unique: 0,
    'super-unique': 0,
    ultimate: 0,
  };

  const validRarities = new Set(['common', 'enchanted', 'unique', 'super-unique', 'ultimate']);

  for (const item of INITIAL_EQUIPMENT_ITEMS) {
    itemsByCategory[item.categoryId] = (itemsByCategory[item.categoryId] || 0) + 1;
    itemsByRarity[item.rarity] = (itemsByRarity[item.rarity] || 0) + 1;

    if (!categoryIds.has(item.categoryId)) {
      errors.push(`Ítem ${item.id} pertenece a categoryId inválida: ${item.categoryId}`);
    }

    if (!validRarities.has(item.rarity)) {
      errors.push(`Ítem ${item.id} tiene rareza inválida: ${item.rarity}`);
    }

    if (!item.iconKey || !getAssetFilePath(item.iconKey)) {
      errors.push(`Ítem ${item.id} tiene iconKey inválido o sin asset: ${item.iconKey}`);
    }

    if (!item.nameEs || !item.nameEn) errors.push(`Ítem ${item.id} tiene nombre incompleto.`);
    if (!item.statsEs || !item.statsEn) errors.push(`Ítem ${item.id} tiene stats incompletos.`);
    if (!item.effectEs || !item.effectEn) errors.push(`Ítem ${item.id} tiene efecto incompleto.`);

    if (!item.equipableHeroIds || item.equipableHeroIds.length === 0) {
      errors.push(`Ítem ${item.id} no tiene clases equipables asignadas.`);
    } else {
      for (const eqHero of item.equipableHeroIds) {
        if (!heroIds.has(eqHero)) {
          errors.push(`Ítem ${item.id} asigna heroId inválido: ${eqHero}`);
        }
      }
    }

    // Reglas de compatibilidad de la Wiki de Patapon 3
    if (item.categoryId === 'helmet') {
      if (item.equipableHeroIds.includes('destrobo')) {
        errors.push(`Ítem de casco ${item.id} incluye 'destrobo' (Destrobo no equipa cascos).`);
      }
      if (item.equipableHeroIds.includes('bowmunk')) {
        errors.push(`Ítem de casco ${item.id} incluye 'bowmunk' (Bowmunk no equipa cascos).`);
      }
      if (item.equipableHeroIds.includes('oohoroc')) {
        errors.push(`Ítem de casco ${item.id} incluye 'oohoroc' (Oohoroc usa calzado, no cascos).`);
      }
    }

    if (item.categoryId === 'dagger') {
      const isEquipableValid = item.equipableHeroIds.length === 2 &&
        item.equipableHeroIds.includes('myamsar') &&
        item.equipableHeroIds.includes('piekron');
      if (!isEquipableValid) {
        errors.push(`Ítem de daga ${item.id} tiene clases distintas a ['myamsar', 'piekron']: ${item.equipableHeroIds.join(', ')}`);
      }
    }

    if (item.categoryId === 'spear') {
      if (item.equipableHeroIds.includes('taterazay')) {
        errors.push(`Ítem de lanza ${item.id} incluye 'taterazay' (Taterazay no equipa lanzas).`);
      }
    }
  }

  summary.itemsByCategory = itemsByCategory;
  summary.itemsByRarity = itemsByRarity;

  // Confirmar que todas las 32 categorías tienen al menos un ítem
  for (const catId of categoryIds) {
    if (!itemsByCategory[catId] || itemsByCategory[catId] === 0) {
      errors.push(`La categoría '${catId}' no tiene ningún ítem registrado.`);
    }
  }

  // 7. ENCANTAMIENTOS (OFENSIVOS Y DEFENSIVOS SEGÚN WIKI OFICIAL)
  summary.totalEnchantments = INITIAL_ENCHANTMENTS.length;
  console.log(`[7] Verificando Encantamientos Oficiales (${INITIAL_ENCHANTMENTS.length}/12)...`);
  checkUniqueIds('enchantments', INITIAL_ENCHANTMENTS, errors);

  if (INITIAL_ENCHANTMENTS.length !== 12) {
    errors.push(`Se esperaban 12 encantamientos oficiales (5 ofensivos + 7 defensivos), se encontraron ${INITIAL_ENCHANTMENTS.length}.`);
  }

  const offensiveEnchants = INITIAL_ENCHANTMENTS.filter((e) => e.equipmentType === 'offensive');
  const defensiveEnchants = INITIAL_ENCHANTMENTS.filter((e) => e.equipmentType === 'defensive');

  if (offensiveEnchants.length !== 5) {
    errors.push(`Se esperaban 5 encantamientos ofensivos, se encontraron ${offensiveEnchants.length}.`);
  }
  if (defensiveEnchants.length !== 7) {
    errors.push(`Se esperaban 7 encantamientos defensivos, se encontraron ${defensiveEnchants.length}.`);
  }

  for (let i = 0; i < offensiveEnchants.length; i++) {
    const enc = offensiveEnchants[i];
    if (enc.sortOrder !== i + 1) {
      errors.push(`Encantamiento ofensivo ${enc.id} tiene sortOrder incorrecto: ${enc.sortOrder} (esperado: ${i + 1})`);
    }
  }

  for (let i = 0; i < defensiveEnchants.length; i++) {
    const enc = defensiveEnchants[i];
    if (enc.sortOrder !== i + 1) {
      errors.push(`Encantamiento defensivo ${enc.id} tiene sortOrder incorrecto: ${enc.sortOrder} (esperado: ${i + 1})`);
    }
  }

  for (const enc of INITIAL_ENCHANTMENTS) {
    // Verificar que no existan campos obsoletos de dificultad
    if ((enc as any).difficultyOrder !== undefined || (enc as any).difficultyEs !== undefined) {
      errors.push(`Encantamiento ${enc.id} todavía contiene propiedades obsoletas de dificultad.`);
    }
    if (!enc.nameEs || !enc.nameEn || !enc.abbrEs || !enc.abbrEn) {
      errors.push(`Encantamiento ${enc.id} tiene nombres o abreviaciones incompletas.`);
    }
    if (!enc.statsEs || !enc.statsEn) {
      errors.push(`Encantamiento ${enc.id} tiene estadísticas incompletas.`);
    }
    if (!enc.notesEs || !enc.notesEn) {
      errors.push(`Encantamiento ${enc.id} tiene notas incompletas.`);
    }
  }

  // 8. ASSETS REGISTRADOS
  console.log(`[8] Verificando Registro de Activos (${Object.keys(ASSET_FILE_PATHS).length})...`);
  summary.totalAssetKeys = Object.keys(ASSET_FILE_PATHS).length;

  const passed = errors.length === 0;

  console.log('\n====================================================');
  if (passed) {
    console.log('✓ AUDITORÍA EXITOSA: 0 ERRORES ENCONTRADOS.');
  } else {
    console.log(`✗ AUDITORÍA FALLIDA: ${errors.length} ERROR(ES) DETECTADO(S).`);
    errors.forEach((err, idx) => console.log(`  ${idx + 1}. ${err}`));
  }
  console.log('====================================================\n');

  return { passed, errors, warnings, summary };
}

// Ejecutar auditoría si se corre directamente
runAudit();
