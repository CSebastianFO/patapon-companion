import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../components/ScreenHeader';
import { AssetImage } from '../../components/AssetImage';
import { LanguageToggle } from '../../components/LanguageToggle';
import { Patapon3SearchBar } from '../../components/Patapon3SearchBar';
import { useLanguage } from '../../contexts/LanguageContext';
import { theme } from '../../constants/theme';

export default function Patapon3HubScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const isSearching = searchQuery.trim().length >= 2;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={t.hub.title}
        rightElement={<LanguageToggle />}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Patapon3SearchBar query={searchQuery} onChangeQuery={setSearchQuery} />

        {!isSearching && (
          <View style={styles.hubGrid}>
            {/* 1. Clases */}
            <Pressable
              style={({ pressed }) => [
                styles.hubCard,
                { borderColor: theme.colors.accentRed },
                pressed && styles.hubCardPressed,
              ]}
              onPress={() => router.push('/patapon3/classes')}
              accessibilityRole="button"
              accessibilityLabel={t.hub.classes}
            >
              <AssetImage
                assetKey="icon-clases"
                style={styles.hubIcon}
                resizeMode="contain"
              />
              <Text style={styles.hubTitle}>{t.hub.classes}</Text>
            </Pressable>

            {/* 2. Equipamiento */}
            <Pressable
              style={({ pressed }) => [
                styles.hubCard,
                { borderColor: theme.colors.accentOrange },
                pressed && styles.hubCardPressed,
              ]}
              onPress={() => router.push('/patapon3/equipment')}
              accessibilityRole="button"
              accessibilityLabel={t.hub.equipment}
            >
              <AssetImage
                assetKey="icon-equipamiento"
                style={styles.hubIcon}
                resizeMode="contain"
              />
              <Text style={styles.hubTitle}>{t.hub.equipment}</Text>
            </Pressable>

            {/* 3. Adicional */}
            <Pressable
              style={({ pressed }) => [
                styles.hubCard,
                { borderColor: theme.colors.accentYellow },
                pressed && styles.hubCardPressed,
              ]}
              onPress={() => router.push('/patapon3/additional')}
              accessibilityRole="button"
              accessibilityLabel={t.hub.additional}
            >
              <AssetImage
                assetKey="icon-adicional"
                style={styles.hubIcon}
                resizeMode="contain"
              />
              <Text style={styles.hubTitle}>{t.hub.additional}</Text>
            </Pressable>
          </View>
        )}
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
  hubGrid: {
    gap: theme.spacing.md,
  },
  hubCard: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1.5,
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    minHeight: 176,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  hubCardPressed: {
    backgroundColor: theme.colors.surfaceElevated,
    opacity: 0.85,
  },
  hubIcon: {
    width: 100,
    height: 100,
    backgroundColor: 'transparent',
  },
  hubTitle: {
    fontFamily: theme.fonts.displaySemiBold,
    fontSize: 18,
    lineHeight: 24,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
});
