import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';
import { theme } from '../constants/theme';

export const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          language === 'es' && styles.buttonActive,
        ]}
        onPress={() => setLanguage('es')}
        activeOpacity={0.8}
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
      </TouchableOpacity>

      <View style={styles.separator} />

      <TouchableOpacity
        style={[
          styles.button,
          language === 'en' && styles.buttonActive,
        ]}
        onPress={() => setLanguage('en')}
        activeOpacity={0.8}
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
      </TouchableOpacity>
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
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.full,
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
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.textMuted,
    letterSpacing: 0.5,
  },
  labelActive: {
    color: '#FFFFFF',
  },
});
