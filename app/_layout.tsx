import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Stack, ThemeProvider, DarkTheme } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageProvider } from '../contexts/LanguageContext';
import { initDatabase } from '../database/db';
import { theme } from '../constants/theme';

const customDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#0D0D11',
    card: '#0D0D11',
  },
};

export default function RootLayout() {
  const [isDbReady, setIsDbReady] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);

  useEffect(() => {
    async function prepare() {
      try {
        await initDatabase();
        setIsDbReady(true);
      } catch (e: any) {
        console.error('Error inicializando base de datos SQLite:', e);
        setInitError(e?.message ?? 'Error desconocido');
      }
    }
    prepare();
  }, []);

  if (!isDbReady) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="light" />
        <View style={styles.logoCircle}>
          <View style={styles.pupil} />
        </View>
        <Text style={styles.loadingTitle}>PATAPON COMPANION</Text>
        {initError ? (
          <Text style={styles.errorText}>Error al cargar base de datos: {initError}</Text>
        ) : (
          <View style={styles.loadingRow}>
            <ActivityIndicator size="small" color={theme.colors.accentOrange} />
            <Text style={styles.loadingSub}>Preparando base de datos offline...</Text>
          </View>
        )}
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={styles.rootContainer}>
        <ThemeProvider value={customDarkTheme}>
          <LanguageProvider>
            <StatusBar style="light" />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: {
                  backgroundColor: '#0D0D11',
                },
                animation: 'fade',
              }}
            >
              <Stack.Screen name="index" />
              <Stack.Screen name="coming-soon" />
              <Stack.Screen name="patapon3/index" />
              <Stack.Screen name="patapon3/classes/index" />
              <Stack.Screen name="patapon3/classes/[classId]" />
              <Stack.Screen name="patapon3/equipment/index" />
              <Stack.Screen name="patapon3/equipment/enchantments" />
              <Stack.Screen name="patapon3/equipment/[typeId]" />
              <Stack.Screen name="patapon3/additional/index" />
              <Stack.Screen name="patapon3/additional/tips" />
            </Stack>
          </LanguageProvider>
        </ThemeProvider>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: '#0D0D11',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0D0D11',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logoCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 4,
    borderColor: theme.colors.accentOrange,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: theme.colors.surface,
  },
  pupil: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: theme.colors.accentRed,
  },
  loadingTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: theme.colors.text,
    letterSpacing: 2,
    marginBottom: 16,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  loadingSub: {
    fontSize: 13,
    color: theme.colors.textMuted,
  },
  errorText: {
    fontSize: 13,
    color: theme.colors.accentRed,
    textAlign: 'center',
    marginTop: 10,
  },
});
