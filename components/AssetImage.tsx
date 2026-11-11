import React from 'react';
import { Image, ImageProps, ImageStyle, StyleProp, StyleSheet } from 'react-native';
import { AssetKey, getAssetSource } from '../constants/assets';

export interface AssetImageProps extends Omit<ImageProps, 'source'> {
  assetKey: AssetKey;
  style?: StyleProp<ImageStyle>;
  resizeMode?: 'contain' | 'cover' | 'stretch' | 'center' | 'repeat';
}

/**
 * Componente AssetImage:
 * Renderiza de forma segura un activo de Patapon Companion respetando
 * resizeMode="contain" por defecto para no deformar ni estirar las imágenes.
 */
export const AssetImage: React.FC<AssetImageProps> = ({
  assetKey,
  style,
  resizeMode = 'contain',
  ...restProps
}) => {
  const source = getAssetSource(assetKey);
  if (!source) return null;

  return (
    <Image
      source={source}
      style={[styles.defaultImage, style]}
      resizeMode={resizeMode}
      {...restProps}
    />
  );
};

const styles = StyleSheet.create({
  defaultImage: {
    width: '100%',
    height: '100%',
  },
});
