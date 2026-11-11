import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../components/ScreenHeader';
import { RoundIconButton } from '../../components/RoundIconButton';
import { LanguageToggle } from '../../components/LanguageToggle';
import { useLanguage } from '../../contexts/LanguageContext';
import { theme } from '../../constants/theme';

export default function Patapon3HubScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={t.hub.title}
        subtitle="Patapon 3 Companion Hub"
        rightElement={<LanguageToggle />}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.introText}>
          {t.home.patapon3Desc}
        </Text>

        <View style={styles.hubGrid}>
          {/* 1. Clases */}
          <TouchableOpacity
            style={[styles.hubCard, { borderColor: theme.colors.accentRed }]}
            onPress={() => router.push('/patapon3/classes')}
            activeOpacity={0.8}
          >
            <RoundIconButton
              assetKey="icon-clases"
              label={t.hub.classes}
              size={72}
              accentColor={theme.colors.accentRed}
              onPress={() => router.push('/patapon3/classes')}
            />
            <View style={styles.hubInfo}>
              <Text style={styles.hubTitle}>{t.hub.classes}</Text>
              <Text style={styles.hubDesc}>{t.hub.classesDesc}</Text>
              <Text style={[styles.arrowHint, { color: theme.colors.accentRed }]}>
                VER CLASES ›
              </Text>
            </View>
          </TouchableOpacity>

          {/* 2. Equipamiento */}
          <TouchableOpacity
            style={[styles.hubCard, { borderColor: theme.colors.accentOrange }]}
            onPress={() => router.push('/patapon3/equipment')}
            activeOpacity={0.8}
          >
            <RoundIconButton
              assetKey="icon-equipamiento"
              label={t.hub.equipment}
              size={72}
              accentColor={theme.colors.accentOrange}
              onPress={() => router.push('/patapon3/equipment')}
            />
            <View style={styles.hubInfo}>
              <Text style={styles.hubTitle}>{t.hub.equipment}</Text>
              <Text style={styles.hubDesc}>{t.hub.equipmentDesc}</Text>
              <Text style={[styles.arrowHint, { color: theme.colors.accentOrange }]}>
                VER EQUIPAMIENTO ›
              </Text>
            </View>
          </TouchableOpacity>

          {/* 3. Adicional */}
          <TouchableOpacity
            style={[styles.hubCard, { borderColor: theme.colors.accentYellow }]}
            onPress={() => router.push('/patapon3/additional')}
            activeOpacity={0.8}
          >
            <RoundIconButton
              assetKey="icon-adicional"
              label={t.hub.additional}
              size={72}
              accentColor={theme.colors.accentYellow}
              onPress={() => router.push('/patapon3/additional')}
            />
            <View style={styles.hubInfo}>
              <Text style={styles.hubTitle}>{t.hub.additional}</Text>
              <Text style={styles.hubDesc}>{t.hub.additionalDesc}</Text>
              <Text style={[styles.arrowHint, { color: theme.colors.accentYellow }]}>
                VER ADICIONAL ›
              </Text>
            </View>
          </TouchableOpacity>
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
  introText: {
    fontSize: 13,
    color: theme.colors.textMuted,
    lineHeight: 18,
    marginBottom: theme.spacing.lg,
  },
  hubGrid: {
    gap: 16,
  },
  hubCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1.5,
    padding: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  hubInfo: {
    flex: 1,
    marginLeft: theme.spacing.sm,
  },
  hubTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: 4,
  },
  hubDesc: {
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
