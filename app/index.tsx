import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { AssetImage } from '../components/AssetImage';
import { theme } from '../constants/theme';
import { AssetKey, getAssetSource, getExpectedFileName } from '../constants/assets';

interface GameCardProps {
  title: string;
  assetKey: AssetKey;
  accentColor: string;
  titleColor?: string;
  isAvailable?: boolean;
  onPress: () => void;
}

const GameCard: React.FC<GameCardProps> = ({
  title,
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
    <Pressable
      style={({ pressed }) => [
        styles.gameCard,
        { borderColor: accentColor },
        !isAvailable && styles.gameCardDisabled,
        pressed && styles.gameCardPressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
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

      <View style={styles.cardFooter}>
        <Text style={[styles.cardActionText, { color: accentColor }]}>
          {isAvailable ? 'ENTRAR ›' : `${t.common.comingSoon.toUpperCase()} ›`}
        </Text>
      </View>
    </Pressable>
  );
};

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.headerBar}>
        <View>
          <Text style={styles.appTitle}>PATAPON</Text>
          <Text style={styles.appSubtitle}>COMPANION</Text>
        </View>
        <LanguageToggle />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Patapon 1 Card */}
        <GameCard
          title="Patapon"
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
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  appTitle: {
    fontFamily: theme.fonts.displayBold,
    fontSize: 22,
    lineHeight: 28,
    color: theme.colors.textPrimary,
    letterSpacing: 1.5,
  },
  appSubtitle: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 16,
    color: theme.colors.accentOrange,
    letterSpacing: 2.5,
    marginTop: -2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  gameCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1.5,
    padding: theme.spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  gameCardDisabled: {
    opacity: 0.82,
  },
  gameCardPressed: {
    backgroundColor: theme.colors.surfaceElevated,
    opacity: 0.85,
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
  cardFooter: {
    marginTop: 12,
    alignItems: 'flex-end',
  },
  cardActionText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
    letterSpacing: 1,
  },
});
