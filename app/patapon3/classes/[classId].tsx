import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { LanguageToggle } from '../../../components/LanguageToggle';
import { CollapsibleIndex, IndexItem } from '../../../components/CollapsibleIndex';
import { DataTable, ColumnDef } from '../../../components/DataTable';
import { ClassBadgeList } from '../../../components/ClassBadgeList';
import { useLanguage } from '../../../contexts/LanguageContext';
import { theme } from '../../../constants/theme';
import { getAssetSource } from '../../../constants/assets';
import { getHeroDetailById } from '../../../database/repositories/heroRepository';
import { HeroClassDetail } from '../../../models/HeroClass';
import { SkillUsageUnlock, SetSkill, ClassSkill } from '../../../models/Skill';

export default function ClassDetailScreen() {
  const { classId } = useLocalSearchParams<{ classId: string }>();
  const { language, t } = useLanguage();

  const [heroDetail, setHeroDetail] = useState<HeroClassDetail | null>(null);
  const [loading, setLoading] = useState(true);

  const scrollViewRef = useRef<React.ElementRef<typeof ScrollView>>(null);
  const sectionPositions = useRef<Record<string, number>>({});

  useEffect(() => {
    async function loadData() {
      if (!classId) return;
      try {
        setLoading(true);
        const data = await getHeroDetailById(classId);
        setHeroDetail(data);
      } catch (err) {
        console.error('Error cargando detalle de héroe:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [classId]);

  const scrollToSection = (sectionId: string) => {
    const y = sectionPositions.current[sectionId];
    if (y !== undefined && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: Math.max(0, y - 20), animated: true });
    }
  };

  const branchColor =
    heroDetail?.branch === 'escudo'
      ? '#FF8000'
      : heroDetail?.branch === 'lanza'
      ? '#3B82F6'
      : '#31B404';

  const branchLabel =
    heroDetail?.branch === 'escudo'
      ? t.branches.shield
      : heroDetail?.branch === 'lanza'
      ? t.branches.spear
      : t.branches.bow;

  // Índices desplegables
  const indexItems: IndexItem[] = [];
  if (heroDetail?.skillUsageUnlocks && heroDetail.skillUsageUnlocks.length > 0) {
    indexItems.push({
      id: 'sec-unlocks',
      title: language === 'es' ? 'Desbloqueo de Skills' : 'Skill Slot Unlocks',
      badge: `${heroDetail.skillUsageUnlocks.length}`,
      accentColor: branchColor,
    });
  }
  if (heroDetail?.setSkills && heroDetail.setSkills.length > 0) {
    indexItems.push({
      id: 'sec-set-skills',
      title: language === 'es' ? 'Set Skills' : 'Set Skills',
      badge: `${heroDetail.setSkills.length}`,
      accentColor: branchColor,
    });
  }
  if (heroDetail?.classSkills && heroDetail.classSkills.length > 0) {
    indexItems.push({
      id: 'sec-class-skills',
      title: language === 'es' ? 'Class Skills' : 'Class Skills',
      badge: `${heroDetail.classSkills.length}`,
      accentColor: branchColor,
    });
  }

  // Columnas para Desbloqueo de Skills (Skill Usage)
  const unlockColumns: ColumnDef<SkillUsageUnlock>[] = [
    {
      key: 'slotNumber',
      title: language === 'es' ? 'Ranura' : 'Slot',
      width: 100,
      align: 'center',
      render: (item) => (
        <Text style={[styles.badgeCellText, { color: branchColor }]}>Slot #{item.slotNumber}</Text>
      ),
    },
    {
      key: 'unlockLevel',
      title: language === 'es' ? 'Nivel Desbloqueo' : 'Unlock Level',
      width: 160,
      align: 'center',
      render: (item) => (
        <Text style={styles.levelCellText}>Nv. {item.unlockLevel}</Text>
      ),
    },
  ];

  // Columnas para Set Skills (3 columnas exactas con cabeceras fijas en inglés)
  const setSkillColumns: ColumnDef<SetSkill>[] = [
    {
      key: 'name',
      title: 'Skill',
      width: 170,
      render: (item) => (
        <Text style={styles.skillNameText}>
          {language === 'es' ? item.nameEs : item.nameEn}
        </Text>
      ),
    },
    {
      key: 'desc',
      title: 'Description',
      width: 320,
      render: (item) => (
        <Text style={styles.descText}>
          {language === 'es' ? item.descEs : item.descEn}
        </Text>
      ),
    },
    {
      key: 'unlockReq',
      title: 'Unlock Requirement',
      width: 150,
      align: 'center',
      render: (item) => (
        <View style={[styles.levelBadgeContainer, { borderColor: branchColor }]}>
          <Text style={[styles.levelBadgeText, { color: branchColor }]}>
            {language === 'es' ? item.unlockReqEs : item.unlockReqEn}
          </Text>
        </View>
      ),
    },
  ];

  // Columnas para Class Skills (5 columnas exactas con cabeceras fijas en inglés)
  const classSkillColumns: ColumnDef<ClassSkill>[] = [
    {
      key: 'skill',
      title: 'Skill',
      width: 140,
      align: 'center',
      render: (item) => {
        const imageSource = getAssetSource(item.iconKey);
        return (
          <View style={styles.skillCellContainer}>
            <View style={styles.skillIconFrame}>
              {imageSource ? (
                <Image source={imageSource} style={styles.skillIconImage} resizeMode="contain" />
              ) : (
                <View style={styles.skillIconFallback}>
                  <Text style={styles.skillIconFallbackText}>⚔️</Text>
                </View>
              )}
            </View>
            <Text style={styles.skillIconNameText}>
              {language === 'es' ? item.nameEs : item.nameEn}
            </Text>
          </View>
        );
      },
    },
    {
      key: 'desc',
      title: 'Description',
      width: 280,
      render: (item) => (
        <Text style={styles.descText}>
          {language === 'es' ? item.descEs : item.descEn}
        </Text>
      ),
    },
    {
      key: 'unlockReq',
      title: 'Unlock Requirement',
      width: 220,
      render: (item) => (
        <Text style={styles.descText}>
          {language === 'es' ? item.unlockReqEs : item.unlockReqEn}
        </Text>
      ),
    },
    {
      key: 'training',
      title: 'Training',
      width: 280,
      render: (item) => {
        const withoutStr = String(item.xpWithoutMonkey);
        const withStr = String(item.xpWithMonkey);
        const displayWithout =
          withoutStr.includes('EXP') ||
          withoutStr.includes('Puntos') ||
          withoutStr.includes('Maestría') ||
          withoutStr.includes('Mastery')
            ? withoutStr
            : `${withoutStr} EXP`;
        const displayWith =
          withStr.includes('EXP') ||
          withStr.includes('Puntos') ||
          withStr.includes('Maestría') ||
          withStr.includes('Mastery')
            ? withStr
            : `${withStr} EXP`;

        return (
          <View style={styles.trainingContainer}>
            <Text style={styles.trainingConditionText}>
              {language === 'es' ? item.trainingEs : item.trainingEn}
            </Text>
            <View style={styles.xpBox}>
              <Text style={styles.xpText}>{displayWithout}</Text>
              <Text style={styles.xpMonkeyText}>🐒 {displayWith}</Text>
            </View>
          </View>
        );
      },
    },
    {
      key: 'sharedWith',
      title: 'Shared With',
      width: 180,
      render: (item) => <ClassBadgeList heroes={item.sharedWith} size="sm" />,
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={heroDetail?.name ?? (classId as string)}
        subtitle={branchLabel}
        rightElement={<LanguageToggle />}
        accentColor={branchColor}
      />

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={branchColor} />
        </View>
      ) : (
        <ScrollView
          ref={scrollViewRef}
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. Índice Desplegable si hay secciones disponibles */}
          {indexItems.length > 0 && (
            <CollapsibleIndex
              items={indexItems}
              onSelectSection={scrollToSection}
            />
          )}

          {/* 3. Sección Desbloqueos de Ranuras de Habilidades */}
          {heroDetail?.skillUsageUnlocks && heroDetail.skillUsageUnlocks.length > 0 ? (
            <View
              style={styles.section}
              onLayout={(e) => {
                sectionPositions.current['sec-unlocks'] = e.nativeEvent.layout.y;
              }}
            >
              <View style={styles.sectionHeaderRow}>
                <View style={[styles.sectionDot, { backgroundColor: branchColor }]} />
                <Text style={[styles.sectionTitle, { color: branchColor }]}>
                  {language === 'es' ? 'Desbloqueo de Ranuras de Habilidad' : 'Skill Slot Unlocks'}
                </Text>
                <View style={[styles.countBadgePill, { borderColor: branchColor }]}>
                  <Text style={[styles.countBadgePillText, { color: branchColor }]}>
                    {heroDetail.skillUsageUnlocks.length}
                  </Text>
                </View>
              </View>
              <DataTable
                columns={unlockColumns}
                data={heroDetail.skillUsageUnlocks}
                keyExtractor={(item) => item.id}
                accentHeaderColor={branchColor}
              />
            </View>
          ) : null}

          {/* 4. Sección Set Skills */}
          {heroDetail?.setSkills && heroDetail.setSkills.length > 0 ? (
            <View
              style={styles.section}
              onLayout={(e) => {
                sectionPositions.current['sec-set-skills'] = e.nativeEvent.layout.y;
              }}
            >
              <View style={styles.sectionHeaderRow}>
                <View style={[styles.sectionDot, { backgroundColor: branchColor }]} />
                <Text style={[styles.sectionTitle, { color: branchColor }]}>
                  {language === 'es' ? 'Habilidades de Conjunto (Set Skills)' : 'Set Skills'}
                </Text>
                <View style={[styles.countBadgePill, { borderColor: branchColor }]}>
                  <Text style={[styles.countBadgePillText, { color: branchColor }]}>
                    {heroDetail.setSkills.length}
                  </Text>
                </View>
              </View>
              <DataTable
                columns={setSkillColumns}
                data={heroDetail.setSkills}
                keyExtractor={(item) => item.id}
                accentHeaderColor={branchColor}
              />
            </View>
          ) : null}

          {/* 5. Sección Class Skills */}
          {heroDetail?.classSkills && heroDetail.classSkills.length > 0 ? (
            <View
              style={styles.section}
              onLayout={(e) => {
                sectionPositions.current['sec-class-skills'] = e.nativeEvent.layout.y;
              }}
            >
              <View style={styles.sectionHeaderRow}>
                <View style={[styles.sectionDot, { backgroundColor: branchColor }]} />
                <Text style={[styles.sectionTitle, { color: branchColor }]}>
                  {language === 'es' ? 'Habilidades de Clase (Class Skills)' : 'Class Skills'}
                </Text>
                <View style={[styles.countBadgePill, { borderColor: branchColor }]}>
                  <Text style={[styles.countBadgePillText, { color: branchColor }]}>
                    {heroDetail.classSkills.length}
                  </Text>
                </View>
              </View>
              <DataTable
                columns={classSkillColumns}
                data={heroDetail.classSkills}
                keyExtractor={(item) => item.id}
                accentHeaderColor={branchColor}
              />
            </View>
          ) : null}

          {/* Aviso informativo si no hay habilidades */}
          {(!heroDetail?.classSkills || heroDetail.classSkills.length === 0) && (
            <View style={styles.phaseNoticeBox}>
              <View style={[styles.noticeHeader, { borderColor: branchColor }]}>
                <Text style={[styles.noticeTag, { color: branchColor }]}>CLASE SIN HABILIDADES CARGADAS</Text>
              </View>
              <Text style={styles.noticeBody}>{t.classes.phase3Notice}</Text>
            </View>
          )}
        </ScrollView>
      )}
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
  loadingBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginTop: 14,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  countBadgePill: {
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    marginLeft: 8,
  },
  countBadgePillText: {
    fontSize: 11,
    fontWeight: '800',
  },
  badgeCellText: {
    fontSize: 12,
    fontWeight: '700',
  },
  levelCellText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.text,
  },
  levelBadgeContainer: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
  },
  levelBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  skillCellContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  skillIconFrame: {
    width: 52,
    height: 52,
    borderRadius: 8,
    backgroundColor: '#D1D5DB',
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
    overflow: 'hidden',
  },
  skillIconImage: {
    width: '100%',
    height: '100%',
  },
  skillIconFallback: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  skillIconFallbackText: {
    fontSize: 20,
  },
  skillIconNameText: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.text,
    textAlign: 'center',
  },
  skillNameText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.text,
  },
  descText: {
    fontSize: 11,
    color: theme.colors.text,
    lineHeight: 15,
  },
  trainingContainer: {
    gap: 4,
  },
  trainingConditionText: {
    fontSize: 11,
    color: theme.colors.text,
    lineHeight: 15,
  },
  xpBox: {
    alignItems: 'flex-start',
    marginTop: 2,
  },
  xpText: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.text,
  },
  xpMonkeyText: {
    fontSize: 10,
    color: theme.colors.accentYellow,
    fontWeight: '600',
    marginTop: 2,
  },
  phaseNoticeBox: {
    marginTop: 16,
    width: '100%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
  },
  noticeHeader: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.surfaceLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    marginBottom: 8,
  },
  noticeTag: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  noticeBody: {
    fontSize: 13,
    color: theme.colors.text,
    lineHeight: 19,
  },
});
