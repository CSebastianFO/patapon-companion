import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../components/ScreenHeader';
import { useLanguage } from '../contexts/LanguageContext';
import { theme } from '../constants/theme';

export default function ComingSoonScreen() {
  const { game } = useLocalSearchParams<{ game?: string }>();
  const { t } = useLanguage();

  const title = game ?? t.common.comingSoon;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader title={title} subtitle={t.common.comingSoon} />

      <View style={styles.centerContainer}>
        <View style={styles.eyeIconOuter}>
          <View style={styles.eyeIconPupil} />
        </View>

        <Text style={styles.titleText}>{t.common.comingSoon}</Text>
        <Text style={styles.gameTitleText}>{game ?? 'Patapon'}</Text>
        <Text style={styles.descriptionText}>{t.common.comingSoonDesc}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  eyeIconOuter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 4,
    borderColor: theme.colors.accentOrange,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    marginBottom: theme.spacing.lg,
  },
  eyeIconPupil: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.accentRed,
  },
  titleText: {
    fontSize: 24,
    fontWeight: '900',
    color: theme.colors.accentOrange,
    letterSpacing: 2,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  gameTitleText: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
    marginTop: 6,
    marginBottom: 12,
    textAlign: 'center',
  },
  descriptionText: {
    fontSize: 14,
    color: theme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 320,
  },
});
