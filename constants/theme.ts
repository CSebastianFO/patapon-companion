export const theme = {
  colors: {
    background: '#121216',
    surface: '#1C1C24',
    surfaceLight: '#262632',
    border: '#2C2C38',
    text: '#F5F5F7',
    textMuted: '#8E8EA0',
    accentRed: '#E63946',
    accentOrange: '#F4A261',
    accentYellow: '#E9C46A',
    accentCyan: '#2A9D8F',
    // Colores temáticos por rama de Patapon 3
    branchShield: '#E63946',
    branchSpear: '#F4A261',
    branchBow: '#E9C46A',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 6,
    md: 12,
    lg: 16,
    full: 9999,
  },
  typography: {
    title: {
      fontSize: 22,
      fontWeight: 'bold' as const,
      color: '#F5F5F7',
    },
    subtitle: {
      fontSize: 16,
      fontWeight: '600' as const,
      color: '#F4A261',
    },
    body: {
      fontSize: 14,
      color: '#F5F5F7',
    },
    caption: {
      fontSize: 12,
      color: '#8E8EA0',
    },
  },
};
