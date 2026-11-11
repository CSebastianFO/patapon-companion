import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { GlobalSearchBar } from '../components/GlobalSearchBar';
import { AssetImage } from '../components/AssetImage';
import { theme } from '../constants/theme';
import { AssetKey, getAssetSource, getExpectedFileName } from '../constants/assets';

interface GameCardProps {
  title: string;
  badge: string;
  description: string;
  assetKey: AssetKey;
  accentColor: string;
  titleColor?: string;
  isAvailable?: boolean;
  onPress: () => void;
}

const GameCard: React.FC<GameCardProps> = ({
  title,
  badge,
  description,
  assetKey,
  accentColor,
  titleColor,
  isAvailable = false,
  onPress,
}) => {
  const imageSource = getAssetSource(assetKey);
  const expectedFileName = getExpectedFileName(assetKey);
  const { t } = useLanguage();
  const resolvedTitleColor = titleColor || accentColor;

  return (
    <TouchableOpacity
      style={[
        styles.gameCard,
        { borderColor: accentColor },
        !isAvailable && styles.gameCardDisabled,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.badge, { backgroundColor: accentColor }]}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
        {!isAvailable && (
          <View style={styles.comingSoonBadge}>
            <Text style={styles.comingSoonText}>{t.common.comingSoon}</Text>
          </View>
        )}
      </View>

      <View style={[styles.cardLogoContainer, imageSource ? styles.cardLogoWithImage : null]}>
        {imageSource ? (
          <AssetImage
            assetKey={assetKey}
            style={styles.logoImage}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.fallbackLogoBox}>
            <View style={[styles.fallbackEye, { borderColor: resolvedTitleColor }]}>
              <View style={[styles.fallbackPupil, { backgroundColor: resolvedTitleColor }]} />
            </View>
            <Text style={[styles.fallbackTitle, { color: resolvedTitleColor }]}>
              {title}
            </Text>
            {__DEV__ && (
              <Text style={styles.devFileHint}>
                [{expectedFileName}]
              </Text>
            )}
          </View>
        )}
      </View>

      <Text style={styles.cardDescription}>{description}</Text>

      <View style={styles.cardFooter}>
        <Text style={[styles.cardActionText, { color: accentColor }]}>
          {isAvailable ? 'ENTRAR ›' : `${t.common.comingSoon.toUpperCase()} ›`}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default function HomeScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.headerBar}>
        <View>
          <Text style={styles.appTitle}>PATAPON</Text>
          <Text style={styles.appSubtitle}>COMPANION</Text>
        </View>
        <LanguageToggle />
      </View>

      <View style={styles.searchSection}>
        <GlobalSearchBar />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionHeader}>{t.home.selectGame}</Text>

        {/* Patapon 1 Card */}
        <GameCard
          title="Patapon"
          badge="P1"
          description={t.home.patapon1Desc}
          assetKey="logo-patapon-1"
          accentColor="#FFFFFF"
          titleColor="#FFFFFF"
          isAvailable={false}
          onPress={() =>
            router.push({
              pathname: '/coming-soon',
              params: { game: 'Patapon 1' },
            })
          }
        />

        {/* Patapon 2 Card */}
        <GameCard
          title="Patapon 2"
          badge="P2"
          description={t.home.patapon2Desc}
          assetKey="logo-patapon-2"
          accentColor="#8946C5"
          titleColor="#8946C5"
          isAvailable={false}
          onPress={() =>
            router.push({
              pathname: '/coming-soon',
              params: { game: 'Patapon 2' },
            })
          }
        />

        {/* Patapon 3 Card (Disponible) */}
        <GameCard
          title="Patapon 3"
          badge="P3"
          description={t.home.patapon3Desc}
          assetKey="logo-patapon-3"
          accentColor="#3B82F6"
          titleColor="#3B82F6"
          isAvailable={true}
          onPress={() => router.push('/patapon3')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  appTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: theme.colors.text,
    letterSpacing: 2,
  },
  appSubtitle: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.accentOrange,
    letterSpacing: 3,
    marginTop: -2,
  },
  searchSection: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    zIndex: 100,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
    paddingBottom: 48,
  },
  sectionHeader: {
    fontSize: 13,
    color: theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: theme.spacing.md,
    fontWeight: '600',
  },
  gameCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1.5,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  gameCardDisabled: {
    opacity: 0.82,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#121216',
  },
  comingSoonBadge: {
    backgroundColor: theme.colors.surfaceLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  comingSoonText: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.colors.accentOrange,
    textTransform: 'uppercase',
  },
  cardLogoContainer: {
    height: 72,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginVertical: 4,
    padding: 0,
    backgroundColor: 'transparent',
  },
  cardLogoWithImage: {
    padding: 0,
  },
  logoImage: {
    width: '100%',
    height: '100%',
    transform: [{ scale: 1.05 }],
  },
  fallbackLogoBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackEye: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0E0E12',
    marginBottom: 4,
  },
  fallbackPupil: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  fallbackTitle: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  devFileHint: {
    fontSize: 9,
    color: '#636376',
    marginTop: 2,
    fontFamily: 'monospace',
  },
  cardDescription: {
    fontSize: 12,
    color: theme.colors.textMuted,
    lineHeight: 17,
    marginTop: 6,
  },
  cardFooter: {
    marginTop: 12,
    alignItems: 'flex-end',
  },
  cardActionText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
