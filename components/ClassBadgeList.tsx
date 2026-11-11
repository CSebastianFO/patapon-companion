import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { HeroSummary } from '../models/HeroClass';
import { getAssetSource } from '../constants/assets';
import { theme } from '../constants/theme';

interface ClassBadgeListProps {
  heroes: HeroSummary[];
  size?: 'sm' | 'md';
}

export const ClassBadgeList: React.FC<ClassBadgeListProps> = ({
  heroes,
  size = 'md',
}) => {
  if (!heroes || heroes.length === 0) {
    return (
      <Text style={styles.noneText}>-</Text>
    );
  }

  const isSmall = size === 'sm';
  const iconSize = isSmall ? 18 : 22;

  return (
    <View style={styles.container}>
      {heroes.map((hero) => {
        const imageSource = getAssetSource(hero.iconKey);
        const branchColor =
          hero.branch === 'escudo'
            ? theme.colors.branchShield
            : hero.branch === 'lanza'
            ? theme.colors.branchSpear
            : hero.branch === 'arco'
            ? theme.colors.branchBow
            : theme.colors.accentOrange;

        const initials = hero.name.substring(0, 2).toUpperCase();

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
                  borderRadius: iconSize / 2,
                  borderColor: branchColor,
                },
              ]}
            >
              {imageSource ? (
                <Image
                  source={imageSource}
                  style={{
                    width: iconSize * 0.8,
                    height: iconSize * 0.8,
                    borderRadius: (iconSize * 0.8) / 2,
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
              ]}
              numberOfLines={1}
            >
              {hero.name}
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
    backgroundColor: '#1E1E28',
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  chipSmall: {
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  iconWrapper: {
    backgroundColor: '#14141A',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  miniInitials: {
    fontWeight: '800',
  },
  heroName: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.text,
  },
  heroNameSmall: {
    fontSize: 10,
  },
  noneText: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontStyle: 'italic',
  },
});
