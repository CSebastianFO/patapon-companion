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
  const { language, t } = useLanguage();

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
        {classes.map((cls) => {
          const displayName = language === 'es' ? (cls.nameEs ?? cls.name) : (cls.nameEn ?? cls.name);
          return (
            <RoundIconButton
              key={cls.id}
              assetKey={cls.assetKey}
              label={displayName}
              size={72}
              accentColor={branchColor}
              labelColor={branchColor}
              hideBorder
              onPress={() => router.push(`/patapon3/classes/${cls.id}`)}
            />
          );
        })}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={t.classes.title}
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
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  branchSection: {
    marginBottom: theme.spacing.xl,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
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
    fontFamily: theme.fonts.displaySemiBold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0.3,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginTop: 4,
  },
});
