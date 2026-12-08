import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { LanguageToggle } from '../../../components/LanguageToggle';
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
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.xl,
  },
  loadingBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tableSection: {
    marginTop: theme.spacing.xl,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  dotIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  sectionTitle: {
    fontFamily: theme.fonts.displaySemiBold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0.2,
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
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: theme.colors.textPrimary,
  },
  abbrBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: theme.radius.sm,
    backgroundColor: 'rgba(137, 70, 197, 0.16)',
    borderWidth: 1,
    borderColor: '#8946C5',
  },
  abbrBadgeText: {
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: '#C084FC',
  },
  statsText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13,
    color: theme.colors.textPrimary,
    lineHeight: 18,
    fontVariant: ['tabular-nums'],
  },
  notesText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13,
    color: theme.colors.textSecondary,
    lineHeight: 18,
    fontVariant: ['tabular-nums'],
  },
});
