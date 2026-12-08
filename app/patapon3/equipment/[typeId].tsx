import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { LanguageToggle } from '../../../components/LanguageToggle';
import { DataTable, ColumnDef } from '../../../components/DataTable';
import { ClassBadgeList } from '../../../components/ClassBadgeList';
import { useLanguage } from '../../../contexts/LanguageContext';
import { theme } from '../../../constants/theme';
import {
  getEquipmentByCategoryGrouped,
  getEquipmentCategoryById,
  EquipmentRarityGroup,
} from '../../../database/repositories/equipmentRepository';
import { EquipmentCategory, EquipmentItem, EquipmentRarity } from '../../../models/Equipment';
import { HeroSummary } from '../../../models/HeroClass';
import { AssetKey, ASSET_MAP } from '../../../constants/assets';

export default function EquipmentCategoryScreen() {
  const { typeId } = useLocalSearchParams<{ typeId: string }>();
  const { language, t } = useLanguage();

  const [category, setCategory] = useState<EquipmentCategory | null>(null);
  const [groupedItems, setGroupedItems] = useState<EquipmentRarityGroup[]>([]);
  const [loading, setLoading] = useState(true);

  const scrollViewRef = useRef<React.ElementRef<typeof ScrollView>>(null);
  const sectionPositions = useRef<Record<string, number>>({});

  useEffect(() => {
    async function loadData() {
      if (!typeId) return;
      try {
        setLoading(true);
        const [catData, itemsData] = await Promise.all([
          getEquipmentCategoryById(typeId),
          getEquipmentByCategoryGrouped(typeId),
        ]);
        setCategory(catData);
        setGroupedItems(itemsData);
      } catch (err) {
        console.error('Error cargando categoría de equipamiento:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [typeId]);

  const scrollToSection = (sectionId: string) => {
    const y = sectionPositions.current[sectionId];
    if (y !== undefined && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: Math.max(0, y - 20), animated: true });
    }
  };

  const categoryName = category
    ? language === 'es'
      ? category.nameEs
      : category.nameEn
    : (typeId as string);

  const classificationColor =
    category?.groupType === 'taterazay'
      ? theme.colors.branchShield
      : category?.groupType === 'yarida'
      ? theme.colors.branchSpear
      : category?.groupType === 'yumiyacha'
      ? theme.colors.branchBow
      : theme.colors.accentCyan;

  const classificationLabel =
    category?.groupType === 'taterazay'
      ? language === 'es'
        ? 'Armas Clase Taterazay'
        : 'Taterazay-Class Weapons'
      : category?.groupType === 'yarida'
      ? language === 'es'
        ? 'Armas Clase Yarida'
        : 'Yarida-Class Weapons'
      : category?.groupType === 'yumiyacha'
      ? language === 'es'
        ? 'Armas Clase Yumiyacha'
        : 'Yumiyacha-Class Weapons'
      : language === 'es'
      ? 'Equipamiento Defensivo'
      : 'Defensive Equipment';

  // Configuración oficial de las 5 rarezas de Patapon 3 (Wiki EN/ES)
  const rarityConfig: Record<EquipmentRarity, { nameEs: string; nameEn: string; color: string; badgeBg: string }> = {
    common: { nameEs: 'Normales', nameEn: 'Common', color: '#FFFFFF', badgeBg: 'rgba(255, 255, 255, 0.10)' },
    enchanted: { nameEs: 'Encantados', nameEn: 'Enchanted', color: '#8946C5', badgeBg: 'rgba(255, 255, 255, 0.10)' },
    unique: { nameEs: 'Únicos', nameEn: 'Unique', color: '#FF8000', badgeBg: 'rgba(255, 255, 255, 0.10)' },
    'super-unique': { nameEs: 'Super Únicos', nameEn: 'Super Unique', color: '#8A0868', badgeBg: 'rgba(255, 255, 255, 0.10)' },
    ultimate: { nameEs: 'Equipamiento Definitivo', nameEn: 'Ultimate', color: '#31B404', badgeBg: 'rgba(255, 255, 255, 0.10)' },
  };

  // Columnas para DataTable de Ítems de Equipamiento
  const getItemColumns = (rarityColor: string): ColumnDef<EquipmentItem>[] => [
    {
      key: 'name',
      title: language === 'es' ? 'Nombre' : 'Item Name',
      width: 235,
      render: (item) => {
        const imageSource = ASSET_MAP[item.iconKey];
        return (
          <View style={styles.itemNameCell}>
            <View style={styles.itemImageContainer}>
              {imageSource ? (
                <Image
                  source={imageSource}
                  style={styles.itemImage}
                  resizeMode="contain"
                />
              ) : (
                <View style={styles.itemImagePlaceholder}>
                  <Text style={[styles.itemPlaceholderText, { color: rarityColor }]}>
                    {item.nameEn.substring(0, 2).toUpperCase()}
                  </Text>
                </View>
              )}
            </View>
            {item.rarity === 'super-unique' ? (
              <View style={styles.superUniqueNamePill}>
                <Text style={styles.superUniqueNameText} numberOfLines={2}>
                  {language === 'es' ? item.nameEs : item.nameEn}
                </Text>
              </View>
            ) : (
              <Text style={[styles.itemNameText, { color: rarityColor }]} numberOfLines={2}>
                {language === 'es' ? item.nameEs : item.nameEn}
              </Text>
            )}
          </View>
        );
      },
    },
    {
      key: 'stats',
      title: language === 'es' ? 'Estadísticas' : 'Stats',
      width: 220,
      render: (item) => (
        <Text style={styles.statsText}>
          {language === 'es' ? item.statsEs : item.statsEn}
        </Text>
      ),
    },
    {
      key: 'effect',
      title: language === 'es' ? 'Efecto Especial' : 'Special Effect',
      width: 260,
      render: (item) => (
        <Text style={styles.descText}>
          {language === 'es' ? item.effectEs : item.effectEn}
        </Text>
      ),
    },
  ];

  // Unión deduplicada de clases equipables para toda la categoría
  const categoryEquipableHeroes: HeroSummary[] = [];
  const seenHeroIds = new Set<string>();
  for (const group of groupedItems) {
    for (const item of group.items) {
      for (const hero of item.equipableHeroes) {
        if (!seenHeroIds.has(hero.id)) {
          seenHeroIds.add(hero.id);
          categoryEquipableHeroes.push(hero);
        }
      }
    }
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={categoryName}
        subtitle={`${t.equipment.title} › ${classificationLabel}`}
        rightElement={<LanguageToggle />}
      />

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={classificationColor} />
        </View>
      ) : (
        <ScrollView
          ref={scrollViewRef}
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Bloque único de clases equipables para este tipo de equipamiento */}
          {categoryEquipableHeroes.length > 0 && (
            <View style={styles.equipableCard}>
              <Text style={styles.equipableLabel}>
                {language === 'es' ? 'Equipable por:' : 'Equipable by:'}
              </Text>
              <ClassBadgeList heroes={categoryEquipableHeroes} size="sm" />
            </View>
          )}

          {/* Tablas por cada grupo de rareza */}
          {groupedItems.map((group) => {
            const conf = rarityConfig[group.rarity];
            const rarityTitle = language === 'es' ? conf.nameEs : conf.nameEn;
            const sectionId = `rarity-${group.rarity}`;

            return (
              <View
                key={group.rarity}
                style={styles.raritySection}
                onLayout={(e) => {
                  sectionPositions.current[sectionId] = e.nativeEvent.layout.y;
                }}
              >
                <View style={styles.sectionHeaderRow}>
                  <View
                    style={[
                      styles.rarityDot,
                      {
                        backgroundColor:
                          group.rarity === 'super-unique'
                            ? theme.colors.superUniqueText
                            : conf.color,
                      },
                    ]}
                  />
                  {group.rarity === 'super-unique' ? (
                    <View style={styles.superUniqueHeaderPill}>
                      <Text style={styles.superUniqueHeaderText}>{rarityTitle}</Text>
                    </View>
                  ) : (
                    <Text style={[styles.rarityTitle, { color: conf.color }]}>
                      {rarityTitle}
                    </Text>
                  )}
                </View>

                <DataTable
                  columns={getItemColumns(conf.color)}
                  data={group.items}
                  keyExtractor={(item) => item.id}
                  accentHeaderColor={conf.color}
                />
              </View>
            );
          })}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  loadingBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  equipableCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  equipableLabel: {
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 11.5,
    lineHeight: 16,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  raritySection: {
    marginTop: theme.spacing.xl,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rarityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  rarityTitle: {
    fontFamily: theme.fonts.displaySemiBold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0.2,
  },
  superUniqueHeaderPill: {
    backgroundColor: theme.colors.superUniqueBg,
    borderColor: theme.colors.superUniqueBorder,
    borderWidth: 1,
    borderRadius: theme.radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  superUniqueHeaderText: {
    fontFamily: theme.fonts.displaySemiBold,
    fontSize: 15,
    lineHeight: 20,
    color: theme.colors.superUniqueText,
  },
  rarityBadgePill: {
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    marginLeft: 8,
  },
  rarityBadgePillText: {
    fontSize: 11,
    fontWeight: '800',
  },
  countText: {
    fontSize: 12,
    color: theme.colors.textMuted,
    marginLeft: 6,
    fontWeight: 'bold',
  },
  itemNameCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  itemImageContainer: {
    width: 56,
    height: 56,
    flexShrink: 0,
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  itemImagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemPlaceholderText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
  },
  itemNameText: {
    flex: 1,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
  },
  superUniqueNamePill: {
    flex: 1,
    backgroundColor: theme.colors.superUniqueBg,
    borderColor: theme.colors.superUniqueBorder,
    borderWidth: 1,
    borderRadius: theme.radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  superUniqueNameText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: theme.colors.superUniqueText,
  },
  statsText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13,
    color: theme.colors.textPrimary,
    lineHeight: 18,
    fontVariant: ['tabular-nums'],
  },
  descText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13,
    color: theme.colors.textSecondary,
    lineHeight: 18,
    fontVariant: ['tabular-nums'],
  },
});
