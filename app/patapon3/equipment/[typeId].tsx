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
import { RoundIconButton } from '../../../components/RoundIconButton';
import { LanguageToggle } from '../../../components/LanguageToggle';
import { CollapsibleIndex, IndexItem } from '../../../components/CollapsibleIndex';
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

  // Configuración oficial de las 5 rarezas de Patapon 3
  const rarityConfig: Record<EquipmentRarity, { nameEs: string; nameEn: string; color: string; badgeBg: string }> = {
    common: { nameEs: 'Común', nameEn: 'Common', color: '#FFFFFF', badgeBg: 'rgba(255, 255, 255, 0.10)' },
    enchanted: { nameEs: 'Encantado', nameEn: 'Enchanted', color: '#8946C5', badgeBg: 'rgba(255, 255, 255, 0.10)' },
    unique: { nameEs: 'Único', nameEn: 'Unique', color: '#FF8000', badgeBg: 'rgba(255, 255, 255, 0.10)' },
    'super-unique': { nameEs: 'Súper Único', nameEn: 'Super Unique', color: '#8A0868', badgeBg: 'rgba(255, 255, 255, 0.10)' },
    ultimate: { nameEs: 'Definitivo', nameEn: 'Ultimate', color: '#31B404', badgeBg: 'rgba(255, 255, 255, 0.10)' },
  };

  // Construir elementos para el índice desplegable
  const indexItems: IndexItem[] = groupedItems.map((group) => {
    const conf = rarityConfig[group.rarity];
    const title = language === 'es' ? conf.nameEs : conf.nameEn;
    return {
      id: `rarity-${group.rarity}`,
      title,
      badge: `${group.items.length}`,
      accentColor: conf.color,
    };
  });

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
            <View style={[styles.itemImageContainer, { borderColor: rarityColor }]}>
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
            <Text style={[styles.itemNameText, { color: rarityColor }]} numberOfLines={2}>
              {language === 'es' ? item.nameEs : item.nameEn}
            </Text>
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
      width: 240,
      render: (item) => (
        <Text style={styles.descText}>
          {language === 'es' ? item.effectEs : item.effectEn}
        </Text>
      ),
    },
    {
      key: 'equipableHeroes',
      title: language === 'es' ? 'Equipable por' : 'Equipable By',
      width: 170,
      render: (item) => <ClassBadgeList heroes={item.equipableHeroes} size="sm" />,
    },
  ];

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
          {/* Tarjeta de cabecera de la categoría */}
          <View style={[styles.heroCard, { borderColor: classificationColor }]}>
            <RoundIconButton
              assetKey={(category?.iconKey ?? 'eq-espada') as AssetKey}
              label={categoryName}
              size={80}
              accentColor={classificationColor}
              onPress={() => {}}
              showFileNameHint={false}
            />

            <View style={[styles.badge, { backgroundColor: classificationColor }]}>
              <Text style={styles.badgeText}>{classificationLabel}</Text>
            </View>
          </View>

          {/* Índice desplegable por rarezas */}
          {indexItems.length > 0 && (
            <CollapsibleIndex
              items={indexItems}
              onSelectSection={scrollToSection}
              titleEs="Rarezas disponibles"
              titleEn="Available Rarities"
            />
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
                  <View style={[styles.rarityDot, { backgroundColor: conf.color }]} />
                  <Text style={[styles.rarityTitle, { color: conf.color }]}>
                    {rarityTitle}
                  </Text>
                  <View style={[styles.rarityBadgePill, { borderColor: conf.color }]}>
                    <Text style={[styles.rarityBadgePillText, { color: conf.color }]}>
                      {group.items.length}
                    </Text>
                  </View>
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
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  loadingBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCard: {
    width: '100%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1.5,
    padding: theme.spacing.md,
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.full,
    marginTop: 4,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#121216',
  },
  raritySection: {
    marginTop: 14,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  rarityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  rarityTitle: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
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
    width: 62,
    height: 62,
    borderRadius: 6,
    backgroundColor: '#D1D5DB',
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    padding: 4,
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
    fontSize: 13,
    fontWeight: '800',
  },
  statsText: {
    fontSize: 11,
    color: theme.colors.text,
    lineHeight: 15,
  },
  descText: {
    fontSize: 11,
    color: theme.colors.textMuted,
    lineHeight: 15,
  },
});
