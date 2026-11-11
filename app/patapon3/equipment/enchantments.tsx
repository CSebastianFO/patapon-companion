import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { RoundIconButton } from '../../../components/RoundIconButton';
import { LanguageToggle } from '../../../components/LanguageToggle';
import { CollapsibleIndex, IndexItem } from '../../../components/CollapsibleIndex';
import { DataTable, ColumnDef } from '../../../components/DataTable';
import { useLanguage } from '../../../contexts/LanguageContext';
import { theme } from '../../../constants/theme';
import { getAllEnchantments } from '../../../database/repositories/equipmentRepository';
import { Enchantment } from '../../../models/Enchantment';
import { ENCHANTMENTS_ITEM } from '../../../constants/navigationIndex';

export default function EnchantmentsScreen() {
  const { language, t } = useLanguage();
  const [enchantments, setEnchantments] = useState<Enchantment[]>([]);
  const [loading, setLoading] = useState(true);

  const scrollViewRef = useRef<React.ElementRef<typeof ScrollView>>(null);
  const sectionPositions = useRef<Record<string, number>>({});

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await getAllEnchantments();
        setEnchantments(data);
      } catch (err) {
        console.error('Error cargando encantamientos:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const title = language === 'es' ? ENCHANTMENTS_ITEM.nameEs : ENCHANTMENTS_ITEM.nameEn;

  const scrollToSection = (sectionId: string) => {
    const y = sectionPositions.current[sectionId];
    if (y !== undefined && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: Math.max(0, y - 20), animated: true });
    }
  };

  const offensiveItems = enchantments
    .filter((e) => e.equipmentType === 'offensive')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const defensiveItems = enchantments
    .filter((e) => e.equipmentType === 'defensive')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const groups = [
    {
      key: 'sec-offensive',
      titleEs: 'Equipamiento Ofensivo',
      titleEn: 'Offensive Equipment',
      color: '#8946C5',
      items: offensiveItems,
    },
    {
      key: 'sec-defensive',
      titleEs: 'Equipamiento Defensivo',
      titleEn: 'Defensive Equipment',
      color: '#8946C5',
      items: defensiveItems,
    },
  ].filter((g) => g.items.length > 0);

  const indexItems: IndexItem[] = groups.map((g) => ({
    id: g.key,
    title: language === 'es' ? g.titleEs : g.titleEn,
    badge: `${g.items.length}`,
    accentColor: '#8946C5',
  }));

  // Columnas para DataTable de Encantamientos (3 columnas según Wiki)
  const getColumns = (): ColumnDef<Enchantment>[] => [
    {
      key: 'name',
      title: language === 'es' ? 'Encantamiento (Abrev.)' : 'Enchantment (Abbr.)',
      width: 210,
      render: (item) => {
        const name = language === 'es' ? item.nameEs : item.nameEn;
        const abbr = language === 'es' ? item.abbrEs : item.abbrEn;
        return (
          <View style={styles.nameContainer}>
            <Text style={styles.enchantNameText}>{name}</Text>
            <View style={styles.abbrBadge}>
              <Text style={styles.abbrBadgeText}>{abbr}</Text>
            </View>
          </View>
        );
      },
    },
    {
      key: 'stats',
      title: language === 'es' ? 'Efectos / Estadísticas' : 'Effects / Stats',
      width: 290,
      render: (item) => (
        <Text style={styles.statsText}>
          {language === 'es' ? item.statsEs : item.statsEn}
        </Text>
      ),
    },
    {
      key: 'notes',
      title: language === 'es' ? 'Notas' : 'Notes',
      width: 310,
      render: (item) => (
        <Text style={styles.notesText}>
          {language === 'es' ? item.notesEs : item.notesEn}
        </Text>
      ),
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={title}
        subtitle={t.equipment.subtitle}
        rightElement={<LanguageToggle />}
        accentColor="#8946C5"
      />

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#8946C5" />
        </View>
      ) : (
        <ScrollView
          ref={scrollViewRef}
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Tarjeta heroica de Encantamientos */}
          <View style={styles.heroCard}>
            <RoundIconButton
              assetKey={ENCHANTMENTS_ITEM.assetKey}
              label={title}
              size={80}
              accentColor="#8946C5"
              onPress={() => {}}
              showFileNameHint={false}
            />
            <Text style={styles.cardInfoDesc}>
              {language === 'es'
                ? 'Los encantamientos modifican las armas y armaduras comunes agregando abreviaturas entre corchetes con poderosos efectos elementales, estados alterados o resistencias.'
                : 'Enchantments modify common weapons and armor by appending bracketed abbreviations that grant powerful elemental effects, status ailments, or defensive boosts.'}
            </Text>
          </View>

          {/* Índice desplegable con las 2 secciones */}
          {indexItems.length > 0 && (
            <CollapsibleIndex
              items={indexItems}
              onSelectSection={scrollToSection}
              titleEs="Categorías de Encantamiento"
              titleEn="Enchantment Categories"
            />
          )}

          {/* Secciones: Ofensivo y Defensivo */}
          {groups.map((group) => {
            const groupTitle = language === 'es' ? group.titleEs : group.titleEn;
            return (
              <View
                key={group.key}
                style={styles.tableSection}
                onLayout={(e) => {
                  sectionPositions.current[group.key] = e.nativeEvent.layout.y;
                }}
              >
                <View style={styles.sectionHeaderRow}>
                  <View style={[styles.dotIndicator, { backgroundColor: group.color }]} />
                  <Text style={[styles.sectionTitle, { color: group.color }]}>
                    {groupTitle}
                  </Text>
                  <View style={styles.countBadgePill}>
                    <Text style={styles.countBadgeText}>{group.items.length}</Text>
                  </View>
                </View>

                <DataTable
                  columns={getColumns()}
                  data={group.items}
                  keyExtractor={(item) => item.id}
                  accentHeaderColor={group.color}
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
    borderColor: '#8946C5',
    padding: theme.spacing.md,
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  cardInfoDesc: {
    fontSize: 12,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
    lineHeight: 18,
    paddingHorizontal: theme.spacing.sm,
  },
  tableSection: {
    marginTop: theme.spacing.md,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  dotIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  countBadgePill: {
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1.5,
    borderColor: '#8946C5',
    backgroundColor: 'rgba(137, 70, 197, 0.16)',
    marginLeft: 8,
  },
  countBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#8946C5',
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  enchantNameText: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.text,
  },
  abbrBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: 'rgba(137, 70, 197, 0.16)',
    borderWidth: 1,
    borderColor: '#8946C5',
  },
  abbrBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#8946C5',
  },
  statsText: {
    fontSize: 11,
    color: theme.colors.text,
    lineHeight: 16,
  },
  notesText: {
    fontSize: 11,
    color: theme.colors.textMuted,
    lineHeight: 16,
  },
});
