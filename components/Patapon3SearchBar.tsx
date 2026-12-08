import React, { useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useLanguage } from '../contexts/LanguageContext';
import { theme } from '../constants/theme';
import { AssetKey } from '../constants/assets';
import { AssetImage } from './AssetImage';
import {
  ALL_HERO_CLASSES,
  INITIAL_CLASS_SKILLS,
  INITIAL_SET_SKILLS,
  INITIAL_SKILL_USAGE_UNLOCKS,
} from '../data/heroes';
import { ALL_EQUIPMENT_CATEGORIES, INITIAL_EQUIPMENT_ITEMS } from '../data/equipment';
import { INITIAL_ENCHANTMENTS } from '../data/enchantments';
import { EquipmentRarity } from '../models/Equipment';

export interface Patapon3SearchResult {
  id: string;
  route: string;
  assetKey: AssetKey;
  titleEs: string;
  titleEn: string;
  treePathEs: string;
  treePathEn: string;
  titleColor?: string;
  isSuperUnique?: boolean;
  searchTextEs: string;
  searchTextEn: string;
}

const RARITY_COLORS: Record<EquipmentRarity, string> = {
  common: '#FFFFFF',
  enchanted: '#8946C5',
  unique: '#FF8000',
  'super-unique': '#8A0868',
  ultimate: '#31B404',
};

function normalizeSearchString(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

interface Patapon3SearchBarProps {
  query: string;
  onChangeQuery: (text: string) => void;
}

export const Patapon3SearchBar: React.FC<Patapon3SearchBarProps> = ({
  query,
  onChangeQuery,
}) => {
  const { language } = useLanguage();
  const router = useRouter();

  const allEntries = useMemo<Patapon3SearchResult[]>(() => {
    const entries: Patapon3SearchResult[] = [];
    const heroMap = new Map(ALL_HERO_CLASSES.map((h) => [h.id, h]));
    const catMap = new Map(ALL_EQUIPMENT_CATEGORIES.map((c) => [c.id, c]));

    const branchLabelEs: Record<string, string> = {
      escudo: 'Rama Escudo',
      lanza: 'Rama Lanza',
      arco: 'Rama Arco',
    };
    const branchLabelEn: Record<string, string> = {
      escudo: 'Shield Branch',
      lanza: 'Spear Branch',
      arco: 'Bow Branch',
    };

    const groupLabelEs: Record<string, string> = {
      taterazay: 'Armas Clase Taterazay',
      yarida: 'Armas Clase Yarida',
      yumiyacha: 'Armas Clase Yumiyacha',
      defensive: 'Equipamiento Defensivo',
    };
    const groupLabelEn: Record<string, string> = {
      taterazay: 'Taterazay-Class Weapons',
      yarida: 'Yarida-Class Weapons',
      yumiyacha: 'Yumiyacha-Class Weapons',
      defensive: 'Defensive Equipment',
    };

    // 1. 21 Clases (Uberheroes)
    for (const hero of ALL_HERO_CLASSES) {
      const bEs = branchLabelEs[hero.branch] || hero.branch;
      const bEn = branchLabelEn[hero.branch] || hero.branch;
      const hEs = hero.nameEs ?? hero.name;
      const hEn = hero.nameEn ?? hero.name;
      entries.push({
        id: `hero-${hero.id}`,
        route: `/patapon3/classes/${hero.id}`,
        assetKey: hero.iconKey,
        titleEs: hEs,
        titleEn: hEn,
        treePathEs: `Clases > ${bEs} > ${hEs}`,
        treePathEn: `Classes > ${bEn} > ${hEn}`,
        searchTextEs: normalizeSearchString(`${hEs} ${hEn} ${bEs} ${hero.unlockReqEs}`),
        searchTextEn: normalizeSearchString(`${hEn} ${hEs} ${bEn} ${hero.unlockReqEn}`),
      });
    }

    // 2. Class Skills
    for (const cs of INITIAL_CLASS_SKILLS) {
      const hero = heroMap.get(cs.heroId);
      const hEs = hero?.nameEs ?? hero?.name ?? cs.heroId;
      const hEn = hero?.nameEn ?? hero?.name ?? cs.heroId;
      entries.push({
        id: `cs-${cs.id}`,
        route: `/patapon3/classes/${cs.heroId}`,
        assetKey: cs.iconKey,
        titleEs: cs.nameEs,
        titleEn: cs.nameEn,
        treePathEs: `Clases > ${hEs} > Habilidades > ${cs.nameEs}`,
        treePathEn: `Classes > ${hEn} > Class Skills > ${cs.nameEn}`,
        searchTextEs: normalizeSearchString(`${cs.nameEs} ${cs.descEs} ${cs.trainingEs} ${hEs}`),
        searchTextEn: normalizeSearchString(`${cs.nameEn} ${cs.descEn} ${cs.trainingEn} ${hEn}`),
      });
    }

    // 3. Set Skills
    for (const ss of INITIAL_SET_SKILLS) {
      const hero = heroMap.get(ss.heroId);
      const hEs = hero?.nameEs ?? hero?.name ?? ss.heroId;
      const hEn = hero?.nameEn ?? hero?.name ?? ss.heroId;
      entries.push({
        id: `ss-${ss.id}`,
        route: `/patapon3/classes/${ss.heroId}`,
        assetKey: hero?.iconKey ?? 'icon-clases',
        titleEs: ss.nameEs,
        titleEn: ss.nameEn,
        treePathEs: `Clases > ${hEs} > Set Skills > ${ss.nameEs}`,
        treePathEn: `Classes > ${hEn} > Set Skills > ${ss.nameEn}`,
        searchTextEs: normalizeSearchString(`${ss.nameEs} ${ss.descEs} ${ss.unlockReqEs} ${hEs}`),
        searchTextEn: normalizeSearchString(`${ss.nameEn} ${ss.descEn} ${ss.unlockReqEn} ${hEn}`),
      });
    }

    // 4. Skill Usage Unlocks
    for (const su of INITIAL_SKILL_USAGE_UNLOCKS) {
      const hero = heroMap.get(su.heroId);
      const hEs = hero?.nameEs ?? hero?.name ?? su.heroId;
      const hEn = hero?.nameEn ?? hero?.name ?? su.heroId;
      const titleEs = `Ranura #${su.slotNumber} (Nv. ${su.unlockLevel})`;
      const titleEn = `Slot #${su.slotNumber} (Lv. ${su.unlockLevel})`;
      entries.push({
        id: `su-${su.id}`,
        route: `/patapon3/classes/${su.heroId}`,
        assetKey: hero?.iconKey ?? 'icon-clases',
        titleEs,
        titleEn,
        treePathEs: `Clases > ${hEs} > Desbloqueo de Ranuras > ${titleEs}`,
        treePathEn: `Classes > ${hEn} > Skill Slot Unlocks > ${titleEn}`,
        searchTextEs: normalizeSearchString(`${titleEs} ranura slot desbloqueo ${hEs}`),
        searchTextEn: normalizeSearchString(`${titleEn} slot unlock ${hEn}`),
      });
    }

    // 5. 32 Categorías de Equipamiento
    for (const cat of ALL_EQUIPMENT_CATEGORIES) {
      const gEs = groupLabelEs[cat.groupType] || cat.groupType;
      const gEn = groupLabelEn[cat.groupType] || cat.groupType;
      entries.push({
        id: `cat-${cat.id}`,
        route: `/patapon3/equipment/${cat.id}`,
        assetKey: cat.iconKey,
        titleEs: cat.nameEs,
        titleEn: cat.nameEn,
        treePathEs: `Equipamiento > ${gEs} > ${cat.nameEs}`,
        treePathEn: `Equipment > ${gEn} > ${cat.nameEn}`,
        searchTextEs: normalizeSearchString(`${cat.nameEs} ${gEs}`),
        searchTextEn: normalizeSearchString(`${cat.nameEn} ${gEn}`),
      });
    }

    // 6. 254 Ítems de Equipamiento
    for (const item of INITIAL_EQUIPMENT_ITEMS) {
      const cat = catMap.get(item.categoryId);
      const catEs = cat?.nameEs ?? item.categoryId;
      const catEn = cat?.nameEn ?? item.categoryId;
      entries.push({
        id: `item-${item.id}`,
        route: `/patapon3/equipment/${item.categoryId}`,
        assetKey: item.iconKey,
        titleEs: item.nameEs,
        titleEn: item.nameEn,
        treePathEs: `Equipamiento > ${catEs} > ${item.nameEs}`,
        treePathEn: `Equipment > ${catEn} > ${item.nameEn}`,
        titleColor: RARITY_COLORS[item.rarity],
        isSuperUnique: item.rarity === 'super-unique',
        searchTextEs: normalizeSearchString(`${item.nameEs} ${catEs} ${item.statsEs} ${item.effectEs}`),
        searchTextEn: normalizeSearchString(`${item.nameEn} ${catEn} ${item.statsEn} ${item.effectEn}`),
      });
    }

    // 7. 12 Encantamientos Oficiales
    for (const enc of INITIAL_ENCHANTMENTS) {
      entries.push({
        id: `enc-${enc.id}`,
        route: '/patapon3/equipment/enchantments',
        assetKey: 'eq-encantamientos',
        titleEs: `${enc.nameEs} [${enc.abbrEs}]`,
        titleEn: `${enc.nameEn} [${enc.abbrEn}]`,
        treePathEs: `Equipamiento > Encantamientos > ${enc.nameEs}`,
        treePathEn: `Equipment > Enchantments > ${enc.nameEn}`,
        titleColor: '#8946C5',
        searchTextEs: normalizeSearchString(`${enc.nameEs} ${enc.abbrEs} ${enc.statsEs} ${enc.notesEs} encantamiento`),
        searchTextEn: normalizeSearchString(`${enc.nameEn} ${enc.abbrEn} ${enc.statsEn} ${enc.notesEn} enchantment`),
      });
    }

    // 8. Tips y Adicional
    const tipTopics: Array<{
      id: string;
      route: string;
      assetKey: AssetKey;
      titleEs: string;
      titleEn: string;
      treePathEs: string;
      treePathEn: string;
      keywordsEs: string;
      keywordsEn: string;
    }> = [
      {
        id: 'tip-general',
        route: '/patapon3/additional/tips',
        assetKey: 'icon-tips',
        titleEs: 'Árboles de Evolución y Tips',
        titleEn: 'Evolution Trees & Tips',
        treePathEs: 'Adicional > Tips > Guía de Evolución de Clases',
        treePathEn: 'Additional > Tips > Class Evolution Guide',
        keywordsEs: 'tips adicional arboles evolucion guia clases desbloqueo',
        keywordsEn: 'tips additional evolution trees guide classes unlock',
      },
      {
        id: 'tip-shield',
        route: '/patapon3/additional/tips',
        assetKey: 'arbol-escudo',
        titleEs: 'Árbol de Evolución: Rama Escudo',
        titleEn: 'Evolution Tree: Shield Branch',
        treePathEs: 'Tips > Árbol Rama Escudo',
        treePathEn: 'Tips > Shield Branch Tree',
        keywordsEs: 'arbol escudo taterazay guardira tondenga destrobo myamsar bowmunk grenburr',
        keywordsEn: 'shield branch tree taterazay guardira tondenga destrobo myamsar bowmunk grenburr',
      },
      {
        id: 'tip-spear',
        route: '/patapon3/additional/tips',
        assetKey: 'arbol-lanza',
        titleEs: 'Árbol de Evolución: Rama Lanza',
        titleEn: 'Evolution Tree: Spear Branch',
        treePathEs: 'Tips > Árbol Rama Lanza',
        treePathEn: 'Tips > Spear Branch Tree',
        keywordsEs: 'arbol lanza yarida kibadda piekron pyokorider wooyari cannassault charibasa',
        keywordsEn: 'spear branch tree yarida kibadda piekron pyokorider wooyari cannassault charibasa',
      },
      {
        id: 'tip-bow',
        route: '/patapon3/additional/tips',
        assetKey: 'arbol-arco',
        titleEs: 'Árbol de Evolución: Rama Arco',
        titleEn: 'Evolution Tree: Bow Branch',
        treePathEs: 'Tips > Árbol Rama Arco',
        treePathEn: 'Tips > Bow Branch Tree',
        keywordsEs: 'arbol arco yumiyacha wondabarappa alosson jamsch oohoroc pingrek cannogabang',
        keywordsEn: 'bow branch tree yumiyacha wondabarappa alosson jamsch oohoroc pingrek cannogabang',
      },
    ];

    for (const tip of tipTopics) {
      entries.push({
        id: tip.id,
        route: tip.route,
        assetKey: tip.assetKey,
        titleEs: tip.titleEs,
        titleEn: tip.titleEn,
        treePathEs: tip.treePathEs,
        treePathEn: tip.treePathEn,
        searchTextEs: normalizeSearchString(`${tip.titleEs} ${tip.keywordsEs}`),
        searchTextEn: normalizeSearchString(`${tip.titleEn} ${tip.keywordsEn}`),
      });
    }

    return entries;
  }, []);

  const normalizedQuery = normalizeSearchString(query);
  const isActive = normalizedQuery.length >= 2;

  const results = useMemo(() => {
    if (!isActive) return [];
    return allEntries.filter((entry) => {
      const target = language === 'es' ? entry.searchTextEs : entry.searchTextEn;
      const altTarget = language === 'es' ? entry.searchTextEn : entry.searchTextEs;
      return target.includes(normalizedQuery) || altTarget.includes(normalizedQuery);
    });
  }, [allEntries, isActive, language, normalizedQuery]);

  const placeholder = language === 'es' ? 'Buscar...' : 'Search...';

  return (
    <View style={styles.wrapper}>
      <View style={[styles.inputContainer, isActive && styles.inputContainerActive]}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textMuted}
          value={query}
          onChangeText={onChangeQuery}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <Pressable
            onPress={() => onChangeQuery('')}
            style={({ pressed }) => [
              styles.clearButton,
              pressed && { opacity: 0.72 },
            ]}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={language === 'es' ? 'Limpiar búsqueda' : 'Clear search'}
          >
            <Text style={styles.clearIcon}>✕</Text>
          </Pressable>
        )}
      </View>

      {query.trim().length === 1 && (
        <Text style={styles.minCharsHint}>
          {language === 'es'
            ? 'Escribe al menos 2 caracteres para buscar...'
            : 'Type at least 2 characters to search...'}
        </Text>
      )}

      {isActive && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsCountText}>
            {language === 'es'
              ? `${results.length} resultado${results.length === 1 ? '' : 's'} en Patapon 3`
              : `${results.length} result${results.length === 1 ? '' : 's'} in Patapon 3`}
          </Text>

          {results.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>
                {language === 'es'
                  ? `No se encontraron resultados para "${query.trim()}"`
                  : `No results found for "${query.trim()}"`}
              </Text>
              <Pressable
                onPress={() => onChangeQuery('')}
                style={({ pressed }) => [
                  styles.emptyClearBtn,
                  pressed && styles.emptyClearBtnPressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel={language === 'es' ? 'Limpiar búsqueda' : 'Clear search'}
              >
                <Text style={styles.emptyClearBtnText}>
                  {language === 'es' ? 'Limpiar búsqueda' : 'Clear search'}
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.resultsList}>
              {results.map((item) => {
                const title = language === 'es' ? item.titleEs : item.titleEn;
                const treePath = language === 'es' ? item.treePathEs : item.treePathEn;
                return (
                  <Pressable
                    key={item.id}
                    style={({ pressed }) => [
                      styles.resultCard,
                      pressed && styles.resultCardPressed,
                    ]}
                    onPress={() => router.push(item.route as any)}
                    accessibilityRole="button"
                    accessibilityLabel={title}
                  >
                    <View style={styles.iconBox}>
                      <AssetImage
                        assetKey={item.assetKey}
                        style={styles.iconImage}
                        resizeMode="contain"
                      />
                    </View>
                    <View style={styles.textBox}>
                      {item.isSuperUnique ? (
                        <View style={styles.superUniquePill}>
                          <Text style={styles.superUniqueTitle} numberOfLines={1}>
                            {title}
                          </Text>
                        </View>
                      ) : (
                        <Text
                          style={[
                            styles.resultTitle,
                            item.titleColor ? { color: item.titleColor } : null,
                          ]}
                          numberOfLines={1}
                        >
                          {title}
                        </Text>
                      )}
                      <Text style={styles.treePathText} numberOfLines={2}>
                        {treePath}
                      </Text>
                    </View>
                    <Text style={styles.chevron}>›</Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginBottom: theme.spacing.lg,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: 14,
    minHeight: 48,
  },
  inputContainerActive: {
    borderColor: theme.colors.accentOrange,
  },
  input: {
    flex: 1,
    fontFamily: theme.fonts.bodyRegular,
    color: theme.colors.textPrimary,
    fontSize: 14,
    paddingVertical: 10,
  },
  clearButton: {
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -8,
  },
  clearIcon: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontFamily: theme.fonts.bodySemiBold,
  },
  minCharsHint: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 6,
    marginLeft: 4,
  },
  resultsContainer: {
    marginTop: theme.spacing.sm,
  },
  resultsCountText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
    color: theme.colors.accentOrange,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontVariant: ['tabular-nums'],
  },
  emptyBox: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.xl,
    alignItems: 'center',
    gap: 12,
  },
  emptyText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  emptyClearBtn: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyClearBtnPressed: {
    opacity: 0.82,
  },
  emptyClearBtnText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 13,
    color: theme.colors.textPrimary,
  },
  resultsList: {
    gap: 10,
  },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 12,
    minHeight: 56,
  },
  resultCardPressed: {
    backgroundColor: theme.colors.surfaceElevated,
    opacity: 0.88,
  },
  iconBox: {
    width: 38,
    height: 38,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 0,
  },
  iconImage: {
    width: 36,
    height: 36,
  },
  textBox: {
    flex: 1,
    gap: 3,
  },
  resultTitle: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 15,
    lineHeight: 20,
    color: theme.colors.textPrimary,
  },
  superUniquePill: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.superUniqueBg,
    borderColor: theme.colors.superUniqueBorder,
    borderWidth: 1,
    borderRadius: theme.radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  superUniqueTitle: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: theme.colors.superUniqueText,
  },
  treePathText: {
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 11.5,
    color: theme.colors.textSecondary,
    lineHeight: 16,
  },
  chevron: {
    fontSize: 18,
    color: theme.colors.textSecondary,
    marginLeft: 8,
    fontFamily: theme.fonts.bodySemiBold,
  },
});
