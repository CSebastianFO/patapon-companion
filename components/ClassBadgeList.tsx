import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { HeroSummary } from '../models/HeroClass';
import { useLanguage } from '../contexts/LanguageContext';
import { theme } from '../constants/theme';
import { HeroChip, HeroChipVariant } from './HeroChip';

interface ClassBadgeListProps {
  heroes: HeroSummary[];
  size?: 'sm' | 'md';
  variant?: HeroChipVariant;
  currentClassId?: string;
}

export const ClassBadgeList: React.FC<ClassBadgeListProps> = ({
  heroes,
  size = 'md',
  variant = 'default',
  currentClassId,
}) => {
  const { language } = useLanguage();
  if (!heroes || heroes.length === 0) {
    return (
      <Text style={styles.noneText}>-</Text>
    );
  }

  return (
    <View style={styles.container}>
      {heroes.map((hero) => {
        const displayName = language === 'es' ? (hero.nameEs ?? hero.name) : (hero.nameEn ?? hero.name);

        return (
          <HeroChip
            key={hero.id}
            classId={hero.id}
            label={displayName}
            icon={hero.iconKey}
            branch={hero.branch}
            variant={variant}
            size={size}
            disabled={currentClassId === hero.id}
          />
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
  noneText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 12,
    color: theme.colors.textMuted,
  },
});
