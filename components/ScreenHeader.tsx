import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useLanguage } from '../contexts/LanguageContext';
import { theme } from '../constants/theme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightElement?: React.ReactNode;
  accentColor?: string;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  showBack = true,
  onBack,
  rightElement,
  accentColor,
}) => {
  const router = useRouter();
  const { t } = useLanguage();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        {showBack ? (
          <Pressable
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.backButtonPressed,
            ]}
            onPress={handleBack}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={t.common.back}
          >
            <Text style={[styles.backArrow, accentColor ? { color: accentColor } : null]}>‹</Text>
            <Text style={styles.backText}>{t.common.back}</Text>
          </Pressable>
        ) : (
          <View style={styles.placeholder} />
        )}

        <View style={styles.rightContainer}>
          {rightElement}
        </View>
      </View>

      <View style={styles.titleContainer}>
        <Text style={[styles.title, accentColor ? { color: accentColor } : null]} numberOfLines={1}>
          {title}
        </Text>
        {subtitle && (
          <Text style={styles.subtitle} numberOfLines={2}>
            {subtitle}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
    minHeight: 44,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  backButtonPressed: {
    backgroundColor: theme.colors.surfaceElevated,
    opacity: 0.82,
  },
  backArrow: {
    fontSize: 22,
    lineHeight: 22,
    color: theme.colors.accentOrange,
    fontFamily: theme.fonts.bodySemiBold,
    marginRight: 4,
    marginTop: -2,
  },
  backText: {
    fontSize: 13.5,
    fontFamily: theme.fonts.bodySemiBold,
    color: theme.colors.textPrimary,
  },
  placeholder: {
    width: 60,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleContainer: {
    marginTop: theme.spacing.sm,
  },
  title: {
    fontFamily: theme.fonts.displayBold,
    fontSize: 22,
    lineHeight: 28,
    color: theme.colors.textPrimary,
    letterSpacing: 0.2,
  },
  subtitle: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13.5,
    color: theme.colors.textSecondary,
    marginTop: 2,
    lineHeight: 19,
  },
});
