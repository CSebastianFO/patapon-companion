import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { RoundIconButton } from '../../../components/RoundIconButton';
import { LanguageToggle } from '../../../components/LanguageToggle';
import { useLanguage } from '../../../contexts/LanguageContext';
import { theme } from '../../../constants/theme';
import {
  ENCHANTMENTS_ITEM,
  EQUIPMENT_CATEGORIES,
} from '../../../constants/navigationIndex';

export default function EquipmentMenuScreen() {
  const router = useRouter();
  const { language, t } = useLanguage();

  const taterazayWeapons = EQUIPMENT_CATEGORIES.filter((eq) => eq.classification === 'taterazay');
  const yaridaWeapons = EQUIPMENT_CATEGORIES.filter((eq) => eq.classification === 'yarida');
  const yumiyachaWeapons = EQUIPMENT_CATEGORIES.filter((eq) => eq.classification === 'yumiyacha');
  const defensiveEquipment = EQUIPMENT_CATEGORIES.filter((eq) => eq.classification === 'defensive');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={t.equipment.title}
        subtitle={t.equipment.subtitle}
        rightElement={<LanguageToggle />}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. SECCIÓN ENCANTAMIENTOS (PRIMERO OBLIGATORIO) */}
        <View style={[styles.sectionContainer, { borderColor: '#8946C5' }]}>
          <View style={styles.sectionHeaderRow}>
            <View style={[styles.sectionDot, { backgroundColor: '#8946C5' }]} />
            <Text style={[styles.sectionTitle, { color: '#8946C5' }]}>
              {t.equipment.sectionEnchantments}
            </Text>
          </View>

          <View style={styles.singleItemRow}>
            <RoundIconButton
              assetKey={ENCHANTMENTS_ITEM.assetKey}
              label={language === 'es' ? ENCHANTMENTS_ITEM.nameEs : ENCHANTMENTS_ITEM.nameEn}
              size={84}
              accentColor="#8946C5"
              onPress={() => router.push(ENCHANTMENTS_ITEM.route as any)}
            />
            <View style={styles.enchantmentNotice}>
              <Text style={styles.enchantmentNoticeTitle}>
                {language === 'es' ? ENCHANTMENTS_ITEM.nameEs : ENCHANTMENTS_ITEM.nameEn}
              </Text>
              <Text style={styles.enchantmentNoticeDesc}>
                {t.equipment.enchantmentsNotice}
              </Text>
            </View>
          </View>
        </View>

        {/* 2. ARMAS CLASE TATERAZAY */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeaderRow}>
            <View style={[styles.sectionDot, { backgroundColor: '#FF8000' }]} />
            <Text style={[styles.sectionTitle, { color: '#FF8000' }]}>
              {t.equipment.sectionTaterazay}
            </Text>
            <Text style={styles.countText}>({taterazayWeapons.length})</Text>
          </View>

          <View style={styles.grid}>
            {taterazayWeapons.map((weapon) => {
              const label = language === 'es' ? weapon.nameEs : weapon.nameEn;
              return (
                <RoundIconButton
                  key={weapon.id}
                  assetKey={weapon.assetKey}
                  label={label}
                  size={76}
                  accentColor="#FF8000"
                  onPress={() => router.push(`/patapon3/equipment/${weapon.id}`)}
                />
              );
            })}
          </View>
        </View>

        {/* 3. ARMAS CLASE YARIDA */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeaderRow}>
            <View style={[styles.sectionDot, { backgroundColor: '#3B82F6' }]} />
            <Text style={[styles.sectionTitle, { color: '#3B82F6' }]}>
              {t.equipment.sectionYarida}
            </Text>
            <Text style={styles.countText}>({yaridaWeapons.length})</Text>
          </View>

          <View style={styles.grid}>
            {yaridaWeapons.map((weapon) => {
              const label = language === 'es' ? weapon.nameEs : weapon.nameEn;
              return (
                <RoundIconButton
                  key={weapon.id}
                  assetKey={weapon.assetKey}
                  label={label}
                  size={76}
                  accentColor="#3B82F6"
                  onPress={() => router.push(`/patapon3/equipment/${weapon.id}`)}
                />
              );
            })}
          </View>
        </View>

        {/* 4. ARMAS CLASE YUMIYACHA */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeaderRow}>
            <View style={[styles.sectionDot, { backgroundColor: '#31B404' }]} />
            <Text style={[styles.sectionTitle, { color: '#31B404' }]}>
              {t.equipment.sectionYumiyacha}
            </Text>
            <Text style={styles.countText}>({yumiyachaWeapons.length})</Text>
          </View>

          <View style={styles.grid}>
            {yumiyachaWeapons.map((weapon) => {
              const label = language === 'es' ? weapon.nameEs : weapon.nameEn;
              return (
                <RoundIconButton
                  key={weapon.id}
                  assetKey={weapon.assetKey}
                  label={label}
                  size={76}
                  accentColor="#31B404"
                  onPress={() => router.push(`/patapon3/equipment/${weapon.id}`)}
                />
              );
            })}
          </View>
        </View>

        {/* 5. EQUIPAMIENTO DEFENSIVO (7 CATEGORÍAS) */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeaderRow}>
            <View style={[styles.sectionDot, { backgroundColor: theme.colors.accentCyan }]} />
            <Text style={[styles.sectionTitle, { color: theme.colors.accentCyan }]}>
              {t.equipment.sectionDefensive}
            </Text>
            <Text style={styles.countText}>({defensiveEquipment.length})</Text>
          </View>

          <View style={styles.grid}>
            {defensiveEquipment.map((item) => {
              const label = language === 'es' ? item.nameEs : item.nameEn;
              return (
                <RoundIconButton
                  key={item.id}
                  assetKey={item.assetKey}
                  label={label}
                  size={76}
                  accentColor={theme.colors.accentCyan}
                  onPress={() => router.push(`/patapon3/equipment/${item.id}`)}
                />
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  sectionContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
    paddingBottom: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  sectionDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  countText: {
    fontSize: 12,
    color: theme.colors.textMuted,
    marginLeft: 6,
    fontWeight: '600',
  },
  singleItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  enchantmentNotice: {
    flex: 1,
    marginLeft: theme.spacing.sm,
  },
  enchantmentNoticeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 4,
  },
  enchantmentNoticeDesc: {
    fontSize: 12,
    color: theme.colors.textMuted,
    lineHeight: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginTop: 4,
  },
});
