import * as SQLite from 'expo-sqlite';
import { CREATE_TABLES_SQL, DROP_DATA_TABLES_SQL, CURRENT_SEED_VERSION } from './schema';
import { seedDatabase } from './seed';

let dbInstance: SQLite.SQLiteDatabase | null = null;
let initPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (dbInstance) {
    return dbInstance;
  }
  return initDatabase();
}

export async function initDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (dbInstance) {
    return dbInstance;
  }
  if (initPromise) {
    return initPromise;
  }

  initPromise = (async () => {
    try {
      const db = await SQLite.openDatabaseAsync('patapon3.db');

      // 1. Asegurar tablas creadas
      await db.execAsync(CREATE_TABLES_SQL);

      // 2. Verificar versión de la semilla
      const metaRow = await db.getFirstAsync<{ value: string }>(
        `SELECT value FROM db_meta WHERE key = 'seed_version';`
      );

      const existingVersion = metaRow ? metaRow.value : null;

      if (existingVersion !== CURRENT_SEED_VERSION) {
        console.log(
          `[Database] Actualizando esquema y datos de ${existingVersion ?? 'ninguna'} a versión ${CURRENT_SEED_VERSION}...`
        );

        await db.withTransactionAsync(async () => {
          // Recrear tablas de datos en orden seguro para garantizar que nuevas columnas existan
          await db.execAsync(DROP_DATA_TABLES_SQL);
          await db.execAsync(CREATE_TABLES_SQL);

          // Ejecutar semillero
          await seedDatabase(db);

          // Guardar versión
          await db.runAsync(
            `INSERT OR REPLACE INTO db_meta (key, value) VALUES ('seed_version', ?);`,
            [CURRENT_SEED_VERSION]
          );
        });

        console.log('[Database] Inicialización y siembra completadas con éxito.');
      }

      dbInstance = db;
      return db;
    } catch (error) {
      // Limpiar locks en caso de fallo para permitir reintento limpio
      initPromise = null;
      dbInstance = null;
      throw error;
    }
  })();

  return initPromise;
}
