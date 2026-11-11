const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT_DIR = path.resolve(__dirname, '..');
const ASSETS_TS_PATH = path.join(ROOT_DIR, 'constants', 'assets.ts');

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const REFERER = 'https://patapon.fandom.com/';

// Helper sleep
const sleep = (ms) => new Promise(res => setTimeout(res, ms));

// Helper slugify
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Consulta la API de MediaWiki para obtener la URL directa de un archivo por su título.
 */
async function getWikiFileUrl(fileTitle) {
  try {
    let cleanTitle = fileTitle.trim();
    if (!cleanTitle.startsWith('File:')) {
      cleanTitle = 'File:' + cleanTitle;
    }
    const apiUrl = `https://patapon.fandom.com/api.php?action=query&titles=${encodeURIComponent(cleanTitle)}&prop=imageinfo&iiprop=url&format=json`;
    const res = await fetch(apiUrl, {
      headers: { 'User-Agent': USER_AGENT }
    });
    if (!res.ok) return null;
    const data = await res.json();
    const pages = data.query?.pages || {};
    for (const pageId in pages) {
      if (pageId === '-1') return null;
      const info = pages[pageId].imageinfo;
      if (info && info.length > 0) {
        return info[0].url;
      }
    }
  } catch (err) {
    console.error(`Error consultando API para ${fileTitle}:`, err.message);
  }
  return null;
}

/**
 * Descarga y convierte a PNG real con verificación de magic bytes.
 */
async function downloadAndSaveImage(fileTitle, targetRelPath, overwrite = false) {
  const fullPath = path.join(ROOT_DIR, targetRelPath);

  // Regla 3: NUNCA sobrescribir archivos que ya existan a menos que overwrite = true
  if (fs.existsSync(fullPath) && !overwrite) {
    return { status: 'skipped_exists' };
  }

  const fileUrl = await getWikiFileUrl(fileTitle);
  if (!fileUrl) {
    return { status: 'not_found', reason: 'URL no encontrada en API de MediaWiki' };
  }

  // Descargar con format=original y headers de navegador
  const downloadUrl = fileUrl.includes('?') ? `${fileUrl}&format=original` : `${fileUrl}?format=original`;
  
  try {
    const res = await fetch(downloadUrl, {
      headers: {
        'User-Agent': USER_AGENT,
        'Referer': REFERER,
        'Accept': 'image/png,image/*;q=0.8'
      }
    });

    if (!res.ok) {
      return { status: 'error', reason: `HTTP ${res.status}` };
    }

    const rawBuffer = Buffer.from(await res.arrayBuffer());
    if (rawBuffer.length < 8) {
      return { status: 'error', reason: 'Buffer demasiado pequeño' };
    }

    const magicHex = rawBuffer.subarray(0, 4).toString('hex').toLowerCase();
    let finalPngBuffer = null;
    let convertedWithSharp = false;

    // Magic bytes PNG: 89 50 4E 47
    if (magicHex === '89504e47') {
      finalPngBuffer = rawBuffer;
    } else {
      // Intentar convertir con sharp
      try {
        finalPngBuffer = await sharp(rawBuffer).png().toBuffer();
        const convertedMagic = finalPngBuffer.subarray(0, 4).toString('hex').toLowerCase();
        if (convertedMagic === '89504e47') {
          convertedWithSharp = true;
        } else {
          return { status: 'error', reason: 'Conversión con sharp no produjo PNG válido' };
        }
      } catch (sharpErr) {
        return { status: 'error', reason: `Error al convertir con sharp: ${sharpErr.message}` };
      }
    }

    // Crear carpeta si no existe y guardar
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, finalPngBuffer);

    return {
      status: 'saved',
      converted: convertedWithSharp,
      size: finalPngBuffer.length
    };
  } catch (err) {
    return { status: 'error', reason: err.message };
  }
}

async function main() {
  console.log('🚀 Iniciando descarga de activos oficiales desde patapon.fandom.com...\n');

  // 1. Cargar ASSET_FILE_PATHS
  const assetsTs = fs.readFileSync(ASSETS_TS_PATH, 'utf8');
  const filePathsRegex = /export const ASSET_FILE_PATHS: Record<string, string> = \{([\s\S]*?)\n\};/;
  const filePathsMatch = assetsTs.match(filePathsRegex);
  if (!filePathsMatch) {
    console.error('❌ No se pudo encontrar ASSET_FILE_PATHS');
    process.exit(1);
  }
  const entryRegex = /'([^']+)':\s*'([^']+)'/g;
  let m;
  const assetPaths = {};
  while ((m = entryRegex.exec(filePathsMatch[1])) !== null) {
    assetPaths[m[1]] = m[2];
  }

  const stats = {
    heroes: { direct: 0, sharp: 0, skipped: 0, failed: 0 },
    skills: { direct: 0, sharp: 0, skipped: 0, failed: 0 },
    items: { direct: 0, sharp: 0, skipped: 0, failed: 0 },
    other: { direct: 0, sharp: 0, skipped: 0, failed: 0 }
  };

  const failedOrSkipped = [];

  // =========================================================================
  // FASE 1: DESCARGA DE CLASES (21 HÉROES - MÁSCARAS / ICONOS DE UBERHERO)
  // =========================================================================
  console.log('--- 🛡️  Fase 1: Clases de Héroes (21 Máscaras de Uberhero) ---');
  const HERO_CLASSES = [
    { name: 'Taterazay', key: 'hero-taterazay' },
    { name: 'Destrobo', key: 'hero-destrobo' },
    { name: 'Guardira', key: 'hero-guardira' },
    { name: 'Tondenga', key: 'hero-tondenga' },
    { name: 'Myamsar', key: 'hero-myamsar' },
    { name: 'Bowmunk', key: 'hero-bowmunk' },
    { name: 'Grenburr', key: 'hero-grenburr' },
    { name: 'Yarida', key: 'hero-yarida' },
    { name: 'Kibadda', key: 'hero-kibadda' },
    { name: 'Piekron', key: 'hero-piekron' },
    { name: 'Pyokorider', key: 'hero-pyokorider' },
    { name: 'Wooyari', key: 'hero-wooyari' },
    { name: 'Cannassault', key: 'hero-cannassault' },
    { name: 'Charibasa', key: 'hero-charibasa' },
    { name: 'Yumiyacha', key: 'hero-yumiyacha' },
    { name: 'Wondabarappa', key: 'hero-wondabarappa' },
    { name: 'Alosson', key: 'hero-alosson' },
    { name: 'Jamsch', key: 'hero-jamsch' },
    { name: 'Oohoroc', key: 'hero-oohoroc' },
    { name: 'Pingrek', key: 'hero-pingrek' },
    { name: 'Cannogabang', key: 'hero-cannogabang' }
  ];

  for (const hero of HERO_CLASSES) {
    const relPath = assetPaths[hero.key];
    if (!relPath) continue;

    const wikiFile = `${hero.name}Icon.png`;
    const res = await downloadAndSaveImage(wikiFile, relPath, true);

    if (res.status === 'saved') {
      if (res.converted) stats.heroes.sharp++;
      else stats.heroes.direct++;
      console.log(`  ✓ [Hero Mask] ${hero.name} (${wikiFile}) -> ${relPath} (${res.converted ? 'sharp PNG' : 'direct PNG'})`);
    } else if (res.status === 'skipped_exists') {
      stats.heroes.skipped++;
      console.log(`  - [Hero Mask] ${hero.name} ya existe. Omitido.`);
    } else {
      stats.heroes.failed++;
      failedOrSkipped.push({ key: hero.key, file: wikiFile, reason: res.reason });
      console.warn(`  ✗ [Hero Mask] ${hero.name} falló: ${res.reason}`);
    }
    await sleep(80);
  }

  // =========================================================================
  // FASE 2: DESCARGA DE CLASS SKILLS (105 HABILIDADES)
  // =========================================================================
  console.log('\n--- ⚡ Fase 2: Class Skills (105) ---');
  
  // Extraer mapeo de skills desde los archivos data/heroes
  const heroFiles = ['data/heroes/shieldHeroes.ts', 'data/heroes/spearHeroes.ts', 'data/heroes/bowHeroes.ts'];
  const dataSkills = [];
  for (const hf of heroFiles) {
    const code = fs.readFileSync(path.join(ROOT_DIR, hf), 'utf8');
    const skillRegex = /id:\s*'([a-z0-9-]+)'[\s\S]*?iconKey:\s*'([^']+)'[\s\S]*?nameEn:\s*'([^']+)'/g;
    let sm;
    while ((sm = skillRegex.exec(code)) !== null) {
      if (sm[2].startsWith('skill-')) {
        dataSkills.push({ id: sm[1], iconKey: sm[2], nameEn: sm[3] });
      }
    }
  }

  // Consultar páginas de héroes en la wiki para obtener nombres exactos de imágenes de classskills
  const wikiSkills = [];
  for (const hero of HERO_CLASSES) {
    try {
      const apiUrl = `https://patapon.fandom.com/api.php?action=parse&page=${encodeURIComponent(hero.name)}&format=json&prop=wikitext`;
      const res = await fetch(apiUrl, { headers: { 'User-Agent': USER_AGENT } });
      const data = await res.json();
      const wt = data.parse?.wikitext?.['*'] || '';
      const sectionMatch = wt.match(/<section begin=["']?classskills["']?\s*\/>([\s\S]*?)<section end=["']?classskills["']?\s*\/>/i);
      const content = sectionMatch ? sectionMatch[1] : '';

      const lines = content.split('\n');
      for (const line of lines) {
        const fm = line.match(/\[\[File:([^|\]]+)(?:\|[^\]]*)?\]\](?:<br\s*\/?>)?\s*(.*)/i);
        if (fm) {
          const file = fm[1].trim();
          const rawName = fm[2].replace(/\[\[|\]\]/g, '').trim();
          if (file && !file.includes('128x128')) {
            wikiSkills.push({ hero: hero.name, file, name: rawName });
          }
        }
      }
    } catch (err) {
      console.error(`Error obteniendo skills de ${hero.name}:`, err.message);
    }
    await sleep(60);
  }

  // Emparejar y descargar las 105 habilidades
  for (let i = 0; i < dataSkills.length; i++) {
    const ds = dataSkills[i];
    const relPath = assetPaths[ds.iconKey];
    if (!relPath) continue;

    // Buscar en wikiSkills por nombre exacto o por posición
    let ws = wikiSkills.find(w => slugify(w.name) === slugify(ds.nameEn));
    if (!ws && wikiSkills[i]) {
      ws = wikiSkills[i];
    }

    if (!ws) {
      stats.skills.failed++;
      failedOrSkipped.push({ key: ds.iconKey, file: ds.nameEn, reason: 'No se encontró archivo en wiki' });
      continue;
    }

    const res = await downloadAndSaveImage(ws.file, relPath);
    if (res.status === 'saved') {
      if (res.converted) stats.skills.sharp++;
      else stats.skills.direct++;
      console.log(`  ✓ [Skill] ${ds.iconKey} (${ds.nameEn}) -> ${relPath} (${res.converted ? 'sharp PNG' : 'direct PNG'})`);
    } else if (res.status === 'skipped_exists') {
      stats.skills.skipped++;
    } else {
      stats.skills.failed++;
      failedOrSkipped.push({ key: ds.iconKey, file: ws.file, reason: res.reason });
      console.warn(`  ✗ [Skill] ${ds.iconKey} (${ws.file}) falló: ${res.reason}`);
    }
    await sleep(60);
  }

  // =========================================================================
  // FASE 3: DESCARGA DE ÍTEMS DE EQUIPAMIENTO (32 CATEGORÍAS + ULTIMATE)
  // =========================================================================
  console.log('\n--- ⚔️  Fase 3: Ítems de Equipamiento (32 Categorías + Ultimate) ---');

  const subpageMap = {
    'Swords': 'sword',
    'Blades': 'blade',
    'Arms': 'arm',
    'Daggers': 'dagger',
    'Shivs': 'shiv',
    'Greatswords': 'greatsword',
    'Greatblades': 'greatblade',
    'Axes': 'axe',
    'Clubs': 'club',
    'Spears': 'spear',
    'Pikes': 'pike',
    'Halberds': 'halberd',
    'Bows': 'bow',
    'Longbows': 'longbow',
    'Crossbows': 'crossbow',
    'Horns': 'horn',
    'Longhorns': 'longhorn',
    'Twinhorns': 'twinhorn',
    'Staves': 'staff',
    'Scepters': 'scepter',
    'Cannons': 'cannon',
    'Howitzers': 'howitzer',
    'Lasers': 'laser',
    'Helmets': 'helmet',
    'Shields': 'shield',
    'Greatshields': 'greatshield',
    'Shoulderguards': 'shoulderguard',
    'Capes': 'cape',
    'Shoes': 'shoe',
    'Horses': 'horse',
    'Warhorses': 'warhorse',
    'Chariots': 'chariot'
  };

  const wikiCategoryData = {};
  for (const [subpage, cat] of Object.entries(subpageMap)) {
    try {
      const pageName = `Patapon_3_Equipment/${subpage}`;
      const apiUrl = `https://patapon.fandom.com/api.php?action=parse&page=${encodeURIComponent(pageName)}&format=json&prop=wikitext|images`;
      const res = await fetch(apiUrl, { headers: { 'User-Agent': USER_AGENT } });
      const data = await res.json();
      const wt = data.parse?.wikitext?.['*'] || '';
      const images = data.parse?.images || [];

      const boxRegex = /\{\{EquipmentBox(?:Common|Special)\s*([\s\S]*?)\}\}/gi;
      let b;
      const catItems = [];
      while ((b = boxRegex.exec(wt)) !== null) {
        const boxContent = b[1];
        const nameMatch = boxContent.match(/\|\s*name\s*=\s*([^|\n}]+)/i);
        const typeMatch = boxContent.match(/\|\s*type\s*=\s*([^|\n}]+)/i);
        if (nameMatch) {
          catItems.push({
            name: nameMatch[1].trim(),
            type: typeMatch ? typeMatch[1].trim() : 'Common'
          });
        }
      }
      wikiCategoryData[cat] = { items: catItems, images };
    } catch (e) {
      console.error(`Error obteniendo categoría ${subpage}:`, e.message);
    }
    await sleep(60);
  }

  // Cargar imágenes de Ultimate_Equipment
  let ultimateImages = [];
  try {
    const ultUrl = `https://patapon.fandom.com/api.php?action=parse&page=Ultimate_Equipment&format=json&prop=images`;
    const ultRes = await fetch(ultUrl, { headers: { 'User-Agent': USER_AGENT } });
    const ultData = await ultRes.json();
    ultimateImages = ultData.parse?.images || [];
  } catch (e) {
    console.error('Error obteniendo Ultimate_Equipment:', e.message);
  }

  // Mapeos explícitos para ítems con nombres divergentes en la Wiki
  const explicitItemAliases = {
    'item-arm-natures-touch': "Natura's_Touch_(Uber).png",
    'item-pike-pike': 'Lance_(Uber).png',
    'item-horn-horn': 'Tuba_(Uber).png',
    'item-longhorn-longhorn': 'Horn_(Uber).png',
    'item-staff-phoenix-staff': 'Phoenix_Ultimate_Staff_(Uber).png',
    'item-cape-cape': 'Cotton_Cape_(Uber).png',
    'item-cape-flame-cape': 'Fire_Cape_3_(Uber).png',
    'item-shoe-shoes': 'Sandals_(Uber).png'
  };

  // Iterar sobre todos los ítems en ASSET_FILE_PATHS
  for (const [key, relPath] of Object.entries(assetPaths)) {
    if (!key.startsWith('item-')) continue;

    const parts = key.split('-');
    const cat = parts[1];
    const nameSlug = parts.slice(2).join('-');

    let candidateImage = explicitItemAliases[key] || null;

    if (!candidateImage) {
      const catData = wikiCategoryData[cat];
      const allImages = [...(catData?.images || []), ...ultimateImages];

      // 1. Buscar en items de la categoría
      const foundWikiItem = catData?.items.find(w => slugify(w.name) === nameSlug);
      if (foundWikiItem) {
        const wikiNameClean = foundWikiItem.name.replace(/ /g, '_');
        const candidates = [
          `${wikiNameClean}_3_(Uber).png`,
          `${wikiNameClean}_2_(Uber).png`,
          `${wikiNameClean}_1_(Uber).png`,
          `${wikiNameClean}_(Uber).png`,
          `${foundWikiItem.name}_3_(Uber).png`,
          `${foundWikiItem.name}_2_(Uber).png`,
          `${foundWikiItem.name}_1_(Uber).png`,
          `${foundWikiItem.name}_(Uber).png`
        ];
        for (const c of candidates) {
          const found = allImages.find(img => img.toLowerCase() === c.toLowerCase() || img.replace(/ /g, '_').toLowerCase() === c.replace(/ /g, '_').toLowerCase());
          if (found) {
            candidateImage = found;
            break;
          }
        }
      }

      // 2. Si aún no se encontró, buscar coincidencias con (Uber)
      if (!candidateImage) {
        const uberImages = allImages.filter(img => img.toLowerCase().includes('uber'));
        // Priorizar nivel 3 -> 2 -> 1 -> base
        for (const lvl of ['_3_', '_2_', '_1_', '']) {
          for (const img of uberImages) {
            if (lvl && !img.includes(lvl)) continue;
            const baseName = img.replace(/_\([^\)]+\)\.png$/i, '').replace(/\.png$/i, '');
            const stripped = baseName.replace(/_\d+$/, '').replace(/ \d+$/, '');
            if (slugify(stripped) === nameSlug) {
              candidateImage = img;
              break;
            }
          }
          if (candidateImage) break;
        }
      }
    }

    if (!candidateImage) {
      stats.items.failed++;
      failedOrSkipped.push({ key, file: nameSlug, reason: 'Sin imagen Uberhero coincidente en Wiki' });
      continue;
    }

    const res = await downloadAndSaveImage(candidateImage, relPath);
    if (res.status === 'saved') {
      if (res.converted) stats.items.sharp++;
      else stats.items.direct++;
      console.log(`  ✓ [Item] ${key} (${candidateImage}) -> ${relPath} (${res.converted ? 'sharp PNG' : 'direct PNG'})`);
    } else if (res.status === 'skipped_exists') {
      stats.items.skipped++;
    } else {
      stats.items.failed++;
      failedOrSkipped.push({ key, file: candidateImage, reason: res.reason });
      console.warn(`  ✗ [Item] ${key} (${candidateImage}) falló: ${res.reason}`);
    }
    await sleep(60);
  }

  // =========================================================================
  // FASE 4: RESUMEN FINAL
  // =========================================================================
  console.log('\n========================================');
  console.log('🏁 Resumen de Descarga y Conversión:');
  console.log('========================================');
  console.log(`🛡️  Héroes:       ${stats.heroes.direct + stats.heroes.sharp} guardados (${stats.heroes.direct} PNG directo, ${stats.heroes.sharp} vía sharp), ${stats.heroes.skipped} existentes, ${stats.heroes.failed} pendientes`);
  console.log(`⚡ Class Skills: ${stats.skills.direct + stats.skills.sharp} guardados (${stats.skills.direct} PNG directo, ${stats.skills.sharp} vía sharp), ${stats.skills.skipped} existentes, ${stats.skills.failed} pendientes`);
  console.log(`⚔️  Ítems:        ${stats.items.direct + stats.items.sharp} guardados (${stats.items.direct} PNG directo, ${stats.items.sharp} vía sharp), ${stats.items.skipped} existentes, ${stats.items.failed} pendientes`);

  const totalSaved = stats.heroes.direct + stats.heroes.sharp + stats.skills.direct + stats.skills.sharp + stats.items.direct + stats.items.sharp;
  const totalSharp = stats.heroes.sharp + stats.skills.sharp + stats.items.sharp;
  const totalDirect = stats.heroes.direct + stats.skills.direct + stats.items.direct;

  console.log(`\n🎉 Total guardados: ${totalSaved} (${totalDirect} directos, ${totalSharp} convertidos con sharp)`);

  if (failedOrSkipped.length > 0) {
    console.log(`\n⚠️  Archivos omitidos o sin coincidencia segura (${failedOrSkipped.length}):`);
    for (const f of failedOrSkipped.slice(0, 15)) {
      console.log(`  - [${f.key}] ${f.file}: ${f.reason}`);
    }
    if (failedOrSkipped.length > 15) {
      console.log(`  ... y ${failedOrSkipped.length - 15} más (permanecerán en MISSING_ASSETS.md).`);
    }
  }

  console.log('\n✨ Proceso de descarga finalizado con éxito.');
}

main().catch(err => {
  console.error('Fatal error en downloadWikiAssets:', err);
  process.exit(1);
});
