import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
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
        rightElement={<LanguageToggle />}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          style={({ pressed }) => [
            styles.card,
            pressed && styles.cardPressed,
          ]}
          onPress={() => router.push(tipsItem.route as any)}
          accessibilityRole="button"
          accessibilityLabel={tipsLabel}
        >
          <RoundIconButton
            assetKey={tipsItem.assetKey}
            label={tipsLabel}
            size={72}
            accentColor={theme.colors.accentYellow}
            hideBorder
            onPress={() => router.push(tipsItem.route as any)}
          />
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle}>{tipsLabel}</Text>
          </View>
        </Pressable>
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1.5,
    borderColor: theme.colors.accentYellow,
    padding: theme.spacing.lg,
    minHeight: 88,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  cardPressed: {
    backgroundColor: theme.colors.surfaceElevated,
    opacity: 0.85,
  },
  cardInfo: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  cardTitle: {
    fontFamily: theme.fonts.displaySemiBold,
    fontSize: 18,
    lineHeight: 24,
    color: theme.colors.textPrimary,
  },
});
