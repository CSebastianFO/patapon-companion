import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';
import { theme } from '../constants/theme';

export const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          language === 'es' && styles.buttonActive,
          pressed && { opacity: 0.82 },
        ]}
        onPress={() => setLanguage('es')}
        hitSlop={4}
        accessibilityRole="button"
        accessibilityLabel="Cambiar idioma a Español"
      >
        <Text
          style={[
            styles.label,
            language === 'es' && styles.labelActive,
          ]}
        >
          ES
        </Text>
      </Pressable>

      <View style={styles.separator} />

      <Pressable
        style={({ pressed }) => [
          styles.button,
          language === 'en' && styles.buttonActive,
          pressed && { opacity: 0.82 },
        ]}
        onPress={() => setLanguage('en')}
        hitSlop={4}
        accessibilityRole="button"
        accessibilityLabel="Change language to English"
      >
        <Text
          style={[
            styles.label,
            language === 'en' && styles.labelActive,
          ]}
        >
          EN
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 3,
  },
  button: {
    minWidth: 44,
    minHeight: 38,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonActive: {
    backgroundColor: theme.colors.accentRed,
  },
  separator: {
    width: 1,
    height: 14,
    backgroundColor: theme.colors.border,
    marginHorizontal: 2,
  },
  label: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
    color: theme.colors.textSecondary,
    letterSpacing: 0.5,
  },
  labelActive: {
    color: '#FFFFFF',
  },
});
