import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { RoundIconButton } from '../../../components/RoundIconButton';
import { LanguageToggle } from '../../../components/LanguageToggle';
import { useLanguage } from '../../../contexts/LanguageContext';
import { theme } from '../../../constants/theme';
import { ADDITIONAL_ITEMS } from '../../../constants/navigationIndex';

export default function AdditionalMenuScreen() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const tipsItem = ADDITIONAL_ITEMS[0];

  const tipsLabel = language === 'es' ? tipsItem.nameEs : tipsItem.nameEn;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={t.additional.title}
        subtitle={t.additional.subtitle}
        rightElement={<LanguageToggle />}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push(tipsItem.route as any)}
          activeOpacity={0.8}
        >
          <RoundIconButton
            assetKey={tipsItem.assetKey}
            label={tipsLabel}
            size={72}
            accentColor={theme.colors.accentYellow}
            onPress={() => router.push(tipsItem.route as any)}
          />
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle}>{tipsLabel}</Text>
            <Text style={styles.cardDesc}>{t.additional.tipsDesc}</Text>
            <Text style={[styles.arrowHint, { color: theme.colors.accentYellow }]}>
              EXPLORAR TIPS ›
            </Text>
          </View>
        </TouchableOpacity>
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
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1.5,
    borderColor: theme.colors.accentYellow,
    padding: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  cardInfo: {
    flex: 1,
    marginLeft: theme.spacing.sm,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 12,
    color: theme.colors.textMuted,
    lineHeight: 16,
  },
  arrowHint: {
    fontSize: 11,
    fontWeight: '800',
    marginTop: 8,
    letterSpacing: 0.5,
  },
});
