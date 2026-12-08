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
              hideBorder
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
                  hideBorder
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
                  hideBorder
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
                  hideBorder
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
                  hideBorder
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
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  sectionContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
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
    fontFamily: theme.fonts.displaySemiBold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0.3,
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
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 15,
    lineHeight: 20,
    color: theme.colors.textPrimary,
    marginBottom: 4,
  },
  enchantmentNoticeDesc: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13.5,
    color: theme.colors.textSecondary,
    lineHeight: 19,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginTop: 4,
  },
});
