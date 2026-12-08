import React from 'react';
import { Pressable, View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { AssetKey, getAssetSource } from '../constants/assets';
import { theme } from '../constants/theme';
import { HeroBranch } from '../models/HeroClass';

export type HeroChipVariant = 'default' | 'unlock' | 'inherit';

export interface HeroChipProps {
  classId: string;
  label: string;
  icon?: AssetKey;
  branch?: HeroBranch;
  variant?: HeroChipVariant;
  size?: 'sm' | 'md';
  disabled?: boolean;
}

function getBranchColor(branch?: HeroBranch): string | undefined {
  if (branch === 'escudo') return '#FF8000';
  if (branch === 'lanza') return '#3B82F6';
  if (branch === 'arco') return '#31B404';
  return undefined;
}

export const HeroChip: React.FC<HeroChipProps> = ({
  classId,
  label,
  icon,
  branch,
  variant = 'default',
  size = 'md',
  disabled = false,
}) => {
  const router = useRouter();
  const isSmall = size === 'sm';
  const iconSize = isSmall ? 18 : 22;
  const imageSource = icon ? getAssetSource(icon) : undefined;
  const branchColor = getBranchColor(branch);

  const variantBg =
    variant === 'unlock'
      ? 'rgba(244, 162, 97, 0.12)'
      : variant === 'inherit'
      ? 'rgba(42, 157, 143, 0.10)'
      : theme.colors.surfaceElevated;

  const borderColor =
    branchColor ??
    (variant === 'unlock'
      ? theme.colors.accentOrange
      : variant === 'inherit'
      ? theme.colors.accentCyan
      : theme.colors.border);

  const textColor =
    branchColor ??
    (variant === 'unlock'
      ? theme.colors.accentOrange
      : theme.colors.textPrimary);

  const initials = label.substring(0, 2).toUpperCase();

  return (
    <Pressable
      disabled={disabled}
      onPress={() => router.push(`/patapon3/classes/${classId}`)}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.chip,
        isSmall && styles.chipSmall,
        {
          backgroundColor: variantBg,
          borderColor,
        },
        disabled && styles.chipDisabled,
        pressed && !disabled && styles.chipPressed,
      ]}
    >
      {icon && (
        <View style={[styles.iconWrapper, { width: iconSize, height: iconSize }]}>
          {imageSource ? (
            <Image
              source={imageSource}
              style={{ width: iconSize, height: iconSize }}
              resizeMode="contain"
            />
          ) : (
            <Text
              style={[
                styles.miniInitials,
                { fontSize: isSmall ? 8 : 9, color: textColor },
              ]}
            >
              {initials}
            </Text>
          )}
        </View>
      )}

      <Text
        style={[
          styles.label,
          isSmall && styles.labelSmall,
          { color: textColor },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>

      {!disabled && (
        <Text style={[styles.chevron, { color: textColor }]}>›</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    paddingVertical: 5,
    paddingHorizontal: 10,
    gap: 6,
  },
  chipSmall: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    gap: 5,
  },
  chipDisabled: {
    opacity: 0.65,
  },
  chipPressed: {
    opacity: 0.72,
    transform: [{ scale: 0.97 }],
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  miniInitials: {
    fontFamily: theme.fonts.bodySemiBold,
  },
  label: {
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 12,
    color: theme.colors.textPrimary,
  },
  labelSmall: {
    fontSize: 11,
  },
  chevron: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
    lineHeight: 16,
    opacity: 0.8,
  },
});
