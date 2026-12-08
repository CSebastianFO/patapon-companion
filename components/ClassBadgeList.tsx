import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { HeroSummary } from '../models/HeroClass';
import { getAssetSource } from '../constants/assets';
import { useLanguage } from '../contexts/LanguageContext';
import { theme } from '../constants/theme';

interface ClassBadgeListProps {
  heroes: HeroSummary[];
  size?: 'sm' | 'md';
}

export const ClassBadgeList: React.FC<ClassBadgeListProps> = ({
  heroes,
  size = 'md',
}) => {
  const { language } = useLanguage();
  if (!heroes || heroes.length === 0) {
    return (
      <Text style={styles.noneText}>-</Text>
    );
  }

  const isSmall = size === 'sm';
  const iconSize = isSmall ? 20 : 24;

  return (
    <View style={styles.container}>
      {heroes.map((hero) => {
        const displayName = language === 'es' ? (hero.nameEs ?? hero.name) : (hero.nameEn ?? hero.name);
        const imageSource = getAssetSource(hero.iconKey);
        const branchColor =
          hero.branch === 'escudo'
            ? '#FF8000'
            : hero.branch === 'lanza'
            ? '#3B82F6'
            : hero.branch === 'arco'
            ? '#31B404'
            : theme.colors.accentOrange;

        const initials = displayName.substring(0, 2).toUpperCase();

        return (
          <View
            key={hero.id}
            style={[
              styles.chip,
              isSmall && styles.chipSmall,
              { borderColor: branchColor },
            ]}
          >
            <View
              style={[
                styles.iconWrapper,
                {
                  width: iconSize,
                  height: iconSize,
                },
              ]}
            >
              {imageSource ? (
                <Image
                  source={imageSource}
                  style={{
                    width: iconSize,
                    height: iconSize,
                  }}
                  resizeMode="contain"
                />
              ) : (
                <Text
                  style={[
                    styles.miniInitials,
                    { fontSize: isSmall ? 8 : 9, color: branchColor },
                  ]}
                >
                  {initials}
                </Text>
              )}
            </View>
            <Text
              style={[
                styles.heroName,
                isSmall && styles.heroNameSmall,
                { color: branchColor },
              ]}
              numberOfLines={1}
            >
              {displayName}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  chipSmall: {
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  iconWrapper: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  miniInitials: {
    fontFamily: theme.fonts.bodySemiBold,
  },
  heroName: {
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 11.5,
    color: theme.colors.textPrimary,
  },
  heroNameSmall: {
    fontSize: 11,
  },
  noneText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 12,
    color: theme.colors.textMuted,
  },
});
