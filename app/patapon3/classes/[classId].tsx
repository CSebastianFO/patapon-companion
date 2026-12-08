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
import { DataTable, ColumnDef } from '../../../components/DataTable';
import { ClassBadgeList } from '../../../components/ClassBadgeList';
import { HeroChip } from '../../../components/HeroChip';
import { useLanguage } from '../../../contexts/LanguageContext';
import { theme } from '../../../constants/theme';
import { getAssetSource } from '../../../constants/assets';
import { PATAPON3_CLASSES } from '../../../constants/navigationIndex';
import { getHeroDetailById } from '../../../database/repositories/heroRepository';
import { HeroClassDetail, HeroSummary } from '../../../models/HeroClass';
import { SetSkill, ClassSkill } from '../../../models/Skill';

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

  const unlockReqText = heroDetail
    ? language === 'es'
      ? heroDetail.unlockReqEs
      : heroDetail.unlockReqEn
    : '';

  const prerequisiteClasses = heroDetail
    ? PATAPON3_CLASSES.filter((cls) => {
        if (cls.id === heroDetail.id) return false;
        const candidates = [cls.name, cls.nameEs, cls.nameEn].filter(
          (n): n is string => Boolean(n),
        );
        const searchText = `${heroDetail.unlockReqEs} ${heroDetail.unlockReqEn}`.toLowerCase();
        return candidates.some((name) => searchText.includes(name.toLowerCase()));
      })
    : [];

  const branchClasses = heroDetail
    ? PATAPON3_CLASSES.filter((cls) => cls.branch === heroDetail.branch)
    : [];

  // Resumen de Ranuras de Habilidad (nivel 1 y desbloqueos posteriores > 1)
  const skillUnlocks = heroDetail?.skillUsageUnlocks ?? [];
  const initialSlotsCount = skillUnlocks.filter((u) => u.unlockLevel === 1).length;
  const additionalUnlockGroups = Array.from(
    skillUnlocks
      .filter((u) => u.unlockLevel > 1)
      .reduce((acc, u) => {
        acc.set(u.unlockLevel, (acc.get(u.unlockLevel) ?? 0) + 1);
        return acc;
      }, new Map<number, number>())
      .entries(),
  ).sort(([a], [b]) => a - b);

  // Columnas para Set Skills (Skill, Nivel, Descripción)
  const setSkillColumns: ColumnDef<SetSkill>[] = [
    {
      key: 'name',
      title: language === 'es' ? 'Habilidad' : 'Skill',
      width: 160,
      render: (item) => (
        <Text style={styles.skillNameText}>
          {language === 'es' ? item.nameEs : item.nameEn}
        </Text>
      ),
    },
    {
      key: 'unlockReq',
      title: language === 'es' ? 'Nivel' : 'Lv.',
      width: 120,
      align: 'center',
      render: (item) => (
        <View style={[styles.levelBadgeContainer, { borderColor: branchColor }]}>
          <Text style={[styles.levelBadgeText, { color: branchColor }]}>
            {language === 'es' ? item.unlockReqEs : item.unlockReqEn}
          </Text>
        </View>
      ),
    },
    {
      key: 'desc',
      title: language === 'es' ? 'Descripción' : 'Description',
      width: 340,
      render: (item) => (
        <Text style={styles.descText}>
          {language === 'es' ? item.descEs : item.descEn}
        </Text>
      ),
    },
  ];

  // Columnas para Class Skills (5 columnas exactas con cabeceras fijas en inglés)
  const sharedClassHeroesMap = new Map<string, HeroSummary>();
  (heroDetail?.classSkills ?? []).forEach((skill) => {
    skill.sharedWith.forEach((hero) => {
      if (!sharedClassHeroesMap.has(hero.id)) {
        sharedClassHeroesMap.set(hero.id, hero);
      }
    });
  });
  const sharedClassHeroes = Array.from(sharedClassHeroesMap.values());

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
            {sharedClassHeroes.length > 0 && item.sharedWith.length === 0 && (
              <View style={styles.notInheritedTag}>
                <Text style={styles.notInheritedTagText}>
                  {language === 'es' ? 'No heredable' : 'Not inherited'}
                </Text>
              </View>
            )}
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
        const rawTraining = language === 'es' ? item.trainingEs : item.trainingEn;
        const cleanTraining = rawTraining
          .replace(/,?\s*(?:otorga|yields)?\s*[\d.,]+\s*EXP[^)]*/gi, '')
          .replace(/\(\s*\)/g, '')
          .replace(/\s+\./g, '.')
          .replace(/\s{2,}/g, ' ')
          .trim();

        return (
          <View style={styles.trainingContainer}>
            <Text style={styles.trainingConditionText}>{cleanTraining}</Text>
          </View>
        );
      },
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={
          heroDetail
            ? language === 'es'
              ? heroDetail.nameEs ?? heroDetail.name
              : heroDetail.nameEn ?? heroDetail.name
            : (classId as string)
        }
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
          {/* Sección Desbloqueo y Rama de Evolución */}
          {heroDetail ? (
            <View style={[styles.section, styles.firstSection]}>
              <View style={styles.sectionHeaderRow}>
                <View style={[styles.sectionDot, { backgroundColor: branchColor }]} />
                <Text style={[styles.sectionTitle, { color: branchColor }]}>
                  {language === 'es' ? 'Desbloqueo y Rama' : 'Unlock & Branch'}
                </Text>
              </View>
              <View style={styles.slotsCard}>
                {unlockReqText ? (
                  <View style={styles.unlockBlock}>
                    <Text style={styles.sharedBannerLabel}>
                      {language === 'es' ? 'Requisito de desbloqueo' : 'Unlock requirement'}
                    </Text>
                    <Text style={styles.descText}>{unlockReqText}</Text>
                    {prerequisiteClasses.length > 0 && (
                      <View style={styles.chipsWrap}>
                        {prerequisiteClasses.map((cls) => (
                          <HeroChip
                            key={cls.id}
                            classId={cls.id}
                            label={language === 'es' ? (cls.nameEs ?? cls.name) : (cls.nameEn ?? cls.name)}
                            icon={cls.assetKey}
                            branch={cls.branch}
                            variant="unlock"
                            size="sm"
                          />
                        ))}
                      </View>
                    )}
                  </View>
                ) : null}

                {branchClasses.length > 0 && (
                  <>
                    {unlockReqText ? <View style={styles.slotsDivider} /> : null}
                    <View style={styles.unlockBlock}>
                      <Text style={styles.sharedBannerLabel}>
                        {language === 'es' ? 'Clases de la misma rama' : 'Same branch classes'}
                      </Text>
                      <View style={styles.chipsWrap}>
                        {branchClasses.map((cls) => (
                          <HeroChip
                            key={cls.id}
                            classId={cls.id}
                            label={language === 'es' ? (cls.nameEs ?? cls.name) : (cls.nameEn ?? cls.name)}
                            icon={cls.assetKey}
                            branch={cls.branch}
                            variant="default"
                            size="sm"
                            disabled={cls.id === heroDetail.id}
                          />
                        ))}
                      </View>
                    </View>
                  </>
                )}
              </View>
            </View>
          ) : null}

          {/* Sección Desbloqueos de Ranuras de Habilidades */}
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
                  {language === 'es' ? 'Ranuras de Habilidad' : 'Skill Slot Unlocks'}
                </Text>
              </View>
              <View style={styles.slotsCard}>
                <View style={styles.slotsRow}>
                  <Text style={styles.slotsLabel}>
                    {language === 'es' ? 'Ranuras a Nivel 1:' : 'Slots at Lv. 1:'}
                  </Text>
                  <Text style={[styles.slotsValueText, { color: branchColor }]}>
                    {initialSlotsCount}{' '}
                    {language === 'es'
                      ? initialSlotsCount === 1
                        ? 'ranura'
                        : 'ranuras'
                      : initialSlotsCount === 1
                        ? 'slot'
                        : 'slots'}
                  </Text>
                </View>

                {additionalUnlockGroups.length > 0 && (
                  <>
                    <View style={styles.slotsDivider} />
                    <View style={styles.slotsRow}>
                      <Text style={styles.slotsLabel}>
                        {language === 'es' ? 'Nuevas ranuras:' : 'Additional slots:'}
                      </Text>
                      <View style={styles.slotsChipsRow}>
                        {additionalUnlockGroups.map(([level, count]) => (
                          <View
                            key={level}
                            style={[styles.slotLevelChip, { borderColor: branchColor }]}
                          >
                            <Text style={[styles.slotLevelChipText, { color: branchColor }]}>
                              {language === 'es' ? 'Nv.' : 'Lv.'} {level}
                              {count > 1 ? ` (×${count})` : ''}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  </>
                )}
              </View>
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
                  {language === 'es' ? 'Grupo de Habilidades' : 'Set Skills'}
                </Text>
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
                  {language === 'es' ? 'Habilidades de clase' : 'Class Skills'}
                </Text>
              </View>
              {sharedClassHeroes.length > 0 && (
                <View style={styles.sharedBannerCard}>
                  <Text style={styles.sharedBannerLabel}>
                    {language === 'es' ? 'Heredado por:' : 'Inherited by:'}
                  </Text>
                  <ClassBadgeList
                    heroes={sharedClassHeroes}
                    size="sm"
                    variant="inherit"
                    currentClassId={heroDetail.id}
                  />
                </View>
              )}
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
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.xl,
  },
  loadingBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginTop: theme.spacing.xl,
  },
  firstSection: {
    marginTop: theme.spacing.sm,
  },
  unlockBlock: {
    gap: 6,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  sectionTitle: {
    fontFamily: theme.fonts.displaySemiBold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0.2,
  },
  slotsCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    gap: 10,
  },
  slotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  slotsLabel: {
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  slotsValueText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
    fontVariant: ['tabular-nums'],
  },
  slotsDivider: {
    height: 1,
    backgroundColor: theme.colors.border,
  },
  slotsChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
  },
  slotLevelChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
  },
  slotLevelChipText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11.5,
    fontVariant: ['tabular-nums'],
  },
  levelBadgeContainer: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.radius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
  },
  levelBadgeText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11.5,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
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
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  skillNameText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: theme.colors.textPrimary,
  },
  descText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13,
    color: theme.colors.textPrimary,
    lineHeight: 18,
    fontVariant: ['tabular-nums'],
  },
  trainingContainer: {
    gap: 4,
  },
  trainingConditionText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13,
    color: theme.colors.textPrimary,
    lineHeight: 18,
    fontVariant: ['tabular-nums'],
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
  sharedBannerCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginBottom: 10,
    gap: 6,
  },
  sharedBannerLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  notInheritedTag: {
    marginTop: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.surfaceLight,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  notInheritedTagText: {
    fontSize: 9,
    fontWeight: '700',
    color: theme.colors.textMuted,
  },
});
