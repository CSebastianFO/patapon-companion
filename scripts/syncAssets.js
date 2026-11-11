const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const ASSETS_TS_PATH = path.join(ROOT_DIR, 'constants', 'assets.ts');
const MISSING_MD_PATH = path.join(ROOT_DIR, 'MISSING_ASSETS.md');

function runSync() {
  console.log('🔄 Sincronizando activos locales con constants/assets.ts...');
  
  if (!fs.existsSync(ASSETS_TS_PATH)) {
    console.error(`❌ No se encontró el archivo: ${ASSETS_TS_PATH}`);
    process.exit(1);
  }

  const content = fs.readFileSync(ASSETS_TS_PATH, 'utf8');

  // Extraer ASSET_FILE_PATHS
  const filePathsRegex = /export const ASSET_FILE_PATHS: Record<string, string> = \{([\s\S]*?)\n\};/;
  const filePathsMatch = content.match(filePathsRegex);
  if (!filePathsMatch) {
    console.error('❌ No se pudo encontrar ASSET_FILE_PATHS en constants/assets.ts');
    process.exit(1);
  }

  // Parsear pares clave -> ruta
  const entryRegex = /'([^']+)':\s*'([^']+)'/g;
  let match;
  const assetEntries = [];
  while ((match = entryRegex.exec(filePathsMatch[1])) !== null) {
    assetEntries.push({ key: match[1], relPath: match[2] });
  }

  console.log(`📋 Total de activos registrados en ASSET_FILE_PATHS: ${assetEntries.length}`);

  let presentCount = 0;
  let missingCount = 0;
  const missingByGroup = {};
  const statusByKey = {};

  for (const entry of assetEntries) {
    const fullPath = path.join(ROOT_DIR, entry.relPath);
    const exists = fs.existsSync(fullPath);
    
    // Agrupar por carpeta para el reporte
    const parts = entry.relPath.split('/');
    const group = parts[2] || 'otros'; // e.g. 'logos', 'hub', 'heroes', 'equipamiento', 'tips', 'skills', 'items'

    if (!missingByGroup[group]) {
      missingByGroup[group] = { total: 0, present: 0, missing: [], items: [] };
    }
    missingByGroup[group].total++;

    if (exists) {
      presentCount++;
      missingByGroup[group].present++;
      statusByKey[entry.key] = true;
    } else {
      missingCount++;
      missingByGroup[group].missing.push(entry);
      statusByKey[entry.key] = false;
    }
  }

  // Actualizar ASSET_MAP en constants/assets.ts
  // Reemplazar cada línea del ASSET_MAP con require(...) o null, // require(...)
  const assetMapRegex = /(export const ASSET_MAP: Record<string, ImageSourcePropType \| null> = \{)([\s\S]*?)(\n\};)/;
  const assetMapMatch = content.match(assetMapRegex);

  if (!assetMapMatch) {
    console.error('❌ No se pudo encontrar ASSET_MAP en constants/assets.ts');
    process.exit(1);
  }

  const mapBody = assetMapMatch[2];
  const updatedMapBody = mapBody.replace(
    /('([^']+)'\s*:\s*)(null,\s*\/\/\s*require\('([^']+)'\)|require\('([^']+)'\))(,?)/g,
    (fullLine, prefix, key, currentVal, nullReqPath, activeReqPath, trailingComma) => {
      const exists = statusByKey[key];
      const relPath = assetEntries.find(e => e.key === key)?.relPath;
      const reqPath = relPath ? `../${relPath}` : (nullReqPath || activeReqPath);
      if (exists) {
        return `${prefix}require('${reqPath}')${trailingComma}`;
      } else {
        return `${prefix}null, // require('${reqPath}')${trailingComma}`;
      }
    }
  );

  const updatedContent = content.replace(assetMapRegex, `$1${updatedMapBody}$3`);
  fs.writeFileSync(ASSETS_TS_PATH, updatedContent, 'utf8');
  console.log(`✅ constants/assets.ts actualizado con éxito.`);

  // Generar MISSING_ASSETS.md
  let md = `# Reporte de Activos de Patapon Companion\n\n`;
  md += `Fecha de sincronización: ${new Date().toISOString()}\n\n`;
  md += `## Resumen Global\n\n`;
  md += `- **Total de activos registrados:** ${assetEntries.length}\n`;
  md += `- **Activos presentes en disco:** ${presentCount} (${((presentCount / assetEntries.length) * 100).toFixed(1)}%)\n`;
  md += `- **Activos pendientes (fallback activo):** ${missingCount} (${((missingCount / assetEntries.length) * 100).toFixed(1)}%)\n\n`;

  md += `## Resumen por Grupo\n\n`;
  md += `| Grupo | Total | Presentes | Pendientes | Cobertura |\n`;
  md += `| :--- | :---: | :---: | :---: | :---: |\n`;

  for (const [group, data] of Object.entries(missingByGroup)) {
    const pct = ((data.present / data.total) * 100).toFixed(1);
    md += `| \`${group}\` | ${data.total} | ${data.present} | ${data.missing.length} | ${pct}% |\n`;
  }
  md += `\n`;

  if (missingCount > 0) {
    md += `## Lista de Activos Pendientes\n\n`;
    for (const [group, data] of Object.entries(missingByGroup)) {
      if (data.missing.length === 0) continue;
      md += `### ${group.toUpperCase()} (${data.missing.length} pendientes)\n\n`;
      md += `| Clave | Ruta esperada |\n`;
      md += `| :--- | :--- |\n`;
      for (const m of data.missing) {
        md += `| \`${m.key}\` | \`${m.relPath}\` |\n`;
      }
      md += `\n`;
    }
  } else {
    md += `🎉 **¡Todos los activos registrados están presentes en disco!**\n`;
  }

  fs.writeFileSync(MISSING_MD_PATH, md, 'utf8');
  console.log(`📄 MISSING_ASSETS.md actualizado (${missingCount} pendientes).`);
  console.log(`📊 Total: ${assetEntries.length} | Presentes: ${presentCount} | Pendientes: ${missingCount}`);
}

runSync();
