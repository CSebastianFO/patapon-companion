import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { RoundIconButton } from '../../../components/RoundIconButton';
import { LanguageToggle } from '../../../components/LanguageToggle';
import { useLanguage } from '../../../contexts/LanguageContext';
import { theme } from '../../../constants/theme';
import { PATAPON3_CLASSES, ClassNavigationItem } from '../../../constants/navigationIndex';

export default function ClassesScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  const shieldClasses = PATAPON3_CLASSES.filter((c) => c.branch === 'escudo');
  const spearClasses = PATAPON3_CLASSES.filter((c) => c.branch === 'lanza');
  const bowClasses = PATAPON3_CLASSES.filter((c) => c.branch === 'arco');

  const BRANCH_COLORS = {
    escudo: '#FF8000',
    lanza: '#3B82F6',
    arco: '#31B404',
  };

  const renderClassGrid = (classes: ClassNavigationItem[], branchColor: string) => {
    return (
      <View style={styles.grid}>
        {classes.map((cls) => (
          <RoundIconButton
            key={cls.id}
            assetKey={cls.assetKey}
            label={cls.name}
            subLabel={`#${cls.order}`}
            size={70}
            accentColor={branchColor}
            labelColor={branchColor}
            onPress={() => router.push(`/patapon3/classes/${cls.id}`)}
          />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={t.classes.title}
        subtitle={t.classes.subtitle}
        rightElement={<LanguageToggle />}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Sección Rama Escudo */}
        <View style={[styles.branchSection, { borderColor: BRANCH_COLORS.escudo }]}>
          <View style={styles.sectionHeaderRow}>
            <View style={[styles.branchIndicator, { backgroundColor: BRANCH_COLORS.escudo }]} />
            <Text style={[styles.branchTitle, { color: BRANCH_COLORS.escudo }]}>
              {t.branches.shield}
            </Text>
            <Text style={styles.branchCount}>({shieldClasses.length})</Text>
          </View>
          {renderClassGrid(shieldClasses, BRANCH_COLORS.escudo)}
        </View>

        {/* Sección Rama Lanza */}
        <View style={[styles.branchSection, { borderColor: BRANCH_COLORS.lanza }]}>
          <View style={styles.sectionHeaderRow}>
            <View style={[styles.branchIndicator, { backgroundColor: BRANCH_COLORS.lanza }]} />
            <Text style={[styles.branchTitle, { color: BRANCH_COLORS.lanza }]}>
              {t.branches.spear}
            </Text>
            <Text style={styles.branchCount}>({spearClasses.length})</Text>
          </View>
          {renderClassGrid(spearClasses, BRANCH_COLORS.lanza)}
        </View>

        {/* Sección Rama Arco */}
        <View style={[styles.branchSection, { borderColor: BRANCH_COLORS.arco }]}>
          <View style={styles.sectionHeaderRow}>
            <View style={[styles.branchIndicator, { backgroundColor: BRANCH_COLORS.arco }]} />
            <Text style={[styles.branchTitle, { color: BRANCH_COLORS.arco }]}>
              {t.branches.bow}
            </Text>
            <Text style={styles.branchCount}>({bowClasses.length})</Text>
          </View>
          {renderClassGrid(bowClasses, BRANCH_COLORS.arco)}
        </View>
      </ScrollView>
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
  branchSection: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
    paddingBottom: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  branchIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  branchTitle: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  branchCount: {
    fontSize: 12,
    color: theme.colors.textMuted,
    marginLeft: 6,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginTop: 4,
  },
});
