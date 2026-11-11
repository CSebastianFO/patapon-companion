import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { AssetKey, getAssetSource, getExpectedFileName } from '../constants/assets';
import { theme } from '../constants/theme';

interface RoundIconButtonProps {
  assetKey: AssetKey;
  label: string;
  subLabel?: string;
  onPress: () => void;
  size?: number;
  accentColor?: string;
  borderColor?: string;
  labelColor?: string;
  containerStyle?: ViewStyle;
  showFileNameHint?: boolean;
}

export const RoundIconButton: React.FC<RoundIconButtonProps> = ({
  assetKey,
  label,
  subLabel,
  onPress,
  size = 74,
  accentColor,
  borderColor,
  labelColor,
  containerStyle,
  showFileNameHint = true,
}) => {
  const imageSource = getAssetSource(assetKey);
  const expectedFileName = getExpectedFileName(assetKey);

  // Genera iniciales visuales a partir de la etiqueta (ej. "Taterazay" -> "TA", "Escudo Grande" -> "EG")
  const getInitials = (text: string): string => {
    const words = text.trim().split(/\s+/);
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return text.substring(0, 2).toUpperCase();
  };

  const initials = getInitials(label);
  const resolvedBorderColor = borderColor || accentColor || theme.colors.border;

  return (
    <TouchableOpacity
      style={[styles.container, containerStyle]}
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: resolvedBorderColor,
            backgroundColor: imageSource ? '#D1D5DB' : theme.colors.surface,
          },
        ]}
      >
        {imageSource ? (
          <Image
            source={imageSource}
            style={[
              styles.image,
              {
                width: size * 0.80,
                height: size * 0.80,
              },
            ]}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.fallbackContainer}>
            <Text
              style={[
                styles.fallbackInitials,
                { fontSize: Math.max(14, Math.floor(size * 0.32)) },
                accentColor ? { color: accentColor } : null,
              ]}
            >
              {initials}
            </Text>
            {/* Patapon ocular pupil icon accent */}
            <View
              style={[
                styles.eyeDot,
                accentColor ? { backgroundColor: accentColor } : null,
              ]}
            />
          </View>
        )}
      </View>

      <Text style={[styles.label, labelColor ? { color: labelColor } : null]} numberOfLines={2}>
        {label}
      </Text>

      {subLabel && (
        <Text style={styles.subLabel} numberOfLines={1}>
          {subLabel}
        </Text>
      )}

      {/* Sugerencia discreta para el desarrollador en dev indicando el archivo .png esperado */}
      {showFileNameHint && !imageSource && __DEV__ && (
        <Text style={styles.fileNameHint} numberOfLines={1}>
          {expectedFileName}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: 96,
    marginVertical: 8,
    marginHorizontal: 4,
  },
  circle: {
    backgroundColor: theme.colors.surface,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 4,
    elevation: 4,
  },
  image: {
    borderRadius: theme.borderRadius.full,
  },
  fallbackContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  fallbackInitials: {
    fontWeight: '800',
    color: theme.colors.accentOrange,
    letterSpacing: 0.5,
  },
  eyeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.accentRed,
    marginTop: 2,
  },
  label: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text,
    textAlign: 'center',
    lineHeight: 15,
  },
  subLabel: {
    fontSize: 10,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: 2,
  },
  fileNameHint: {
    fontSize: 8,
    color: '#636376',
    textAlign: 'center',
    marginTop: 3,
    fontFamily: 'monospace',
  },
});
