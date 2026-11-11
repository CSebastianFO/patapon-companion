import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { CollapsibleIndex, IndexItem } from '../../../components/CollapsibleIndex';
import { LanguageToggle } from '../../../components/LanguageToggle';
import { useLanguage } from '../../../contexts/LanguageContext';
import { theme } from '../../../constants/theme';
import {
  AssetKey,
  ASSET_FILE_PATHS,
  getAssetSource,
  getExpectedFileName,
} from '../../../constants/assets';

interface TreeSection {
  id: string;
  assetKey: AssetKey;
  titleEs: string;
  titleEn: string;
  badgeEs: string;
  badgeEn: string;
  accentColor: string;
  summaryEs: string;
  summaryEn: string;
  heroListEs: string;
  heroListEn: string;
}

const TREE_SECTIONS: TreeSection[] = [
  {
    id: 'tree-escudo',
    assetKey: 'arbol-escudo',
    titleEs: 'Rama Escudo',
    titleEn: 'Shield Branch',
    badgeEs: '7 Clases',
    badgeEn: '7 Classes',
    accentColor: theme.colors.branchShield,
    summaryEs: 'Árbol de progresión y desbloqueo de las 7 clases defensivas y de combate cuerpo a cuerpo.',
    summaryEn: 'Progression and unlock tree for all 7 defensive and frontline melee classes.',
    heroListEs: 'Taterazay → Guardira, Tondenga, Destrobo, Myamsar, Bowmunk, Grenburr',
    heroListEn: 'Taterazay → Guardira, Tondenga, Destrobo, Myamsar, Bowmunk, Grenburr',
  },
  {
    id: 'tree-lanza',
    assetKey: 'arbol-lanza',
    titleEs: 'Rama Lanza',
    titleEn: 'Spear Branch',
    badgeEs: '7 Clases',
    badgeEn: '7 Classes',
    accentColor: theme.colors.branchSpear,
    summaryEs: 'Árbol de progresión y desbloqueo de las 7 clases de asalto, caballería y daño penetrante.',
    summaryEn: 'Progression and unlock tree for all 7 assault, cavalry, and spear-thrusting classes.',
    heroListEs: 'Yarida → Kibadda, Piekron, Pyokorider, Wooyari, Cannassault, Charibasa',
    heroListEn: 'Yarida → Kibadda, Piekron, Pyokorider, Wooyari, Cannassault, Charibasa',
  },
  {
    id: 'tree-arco',
    assetKey: 'arbol-arco',
    titleEs: 'Rama Arco',
    titleEn: 'Bow Branch',
    badgeEs: '7 Clases',
    badgeEn: '7 Classes',
    accentColor: theme.colors.branchBow,
    summaryEs: 'Árbol de progresión y desbloqueo de las 7 clases de proyectiles, magia y artillería pesada.',
    summaryEn: 'Progression and unlock tree for all 7 ranged, magic, and heavy artillery classes.',
    heroListEs: 'Yumiyacha → Wondabarappa, Alosson, Jamsch, Oohoroc, Pingrek, Cannogabang',
    heroListEn: 'Yumiyacha → Wondabarappa, Alosson, Jamsch, Oohoroc, Pingrek, Cannogabang',
  },
];

const ZOOM_SCALES = [1.0, 1.5, 2.0, 3.0];

export default function TipsScreen() {
  const { language, t } = useLanguage();
  const scrollViewRef = useRef<React.ElementRef<typeof ScrollView>>(null);
  const sectionPositions = useRef<Record<string, number>>({});

  // Estado del Modal de Zoom
  const [modalVisible, setModalVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<TreeSection | null>(null);
  const [scaleIndex, setScaleIndex] = useState(0);

  const currentScale = ZOOM_SCALES[scaleIndex];

  const handleOpenZoom = (section: TreeSection) => {
    setActiveSection(section);
    setScaleIndex(0);
    setModalVisible(true);
  };

  const handleCloseZoom = () => {
    setModalVisible(false);
    setActiveSection(null);
    setScaleIndex(0);
  };

  const handleZoomIn = () => {
    setScaleIndex((prev) => Math.min(prev + 1, ZOOM_SCALES.length - 1));
  };

  const handleZoomOut = () => {
    setScaleIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleZoomReset = () => {
    setScaleIndex(0);
  };

  const scrollToSection = (sectionId: string) => {
    const y = sectionPositions.current[sectionId];
    if (y !== undefined && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: Math.max(0, y - 20), animated: true });
    }
  };

  const indexItems: IndexItem[] = TREE_SECTIONS.map((sec) => ({
    id: sec.id,
    title: language === 'es' ? sec.titleEs : sec.titleEn,
    badge: language === 'es' ? sec.badgeEs : sec.badgeEn,
    accentColor: sec.accentColor,
  }));

  const windowDimensions = Dimensions.get('window');
  const previewWidth = windowDimensions.width - theme.spacing.md * 2 - theme.spacing.lg * 2;
  const previewHeight = Math.round(previewWidth * (544 / 960));

  const modalBaseWidth = windowDimensions.width - 32;
  const modalBaseHeight = Math.round(modalBaseWidth * (544 / 960));

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" />
      <ScreenHeader
        title={t.additional.tips}
        subtitle={language === 'es' ? 'Árboles de evolución de clases' : 'Class Evolution Trees'}
        rightElement={<LanguageToggle />}
      />

      <ScrollView
        ref={scrollViewRef}
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Descripción general */}
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>
            {language === 'es' ? 'Guía de Evolución de Clases' : 'Class Evolution Guide'}
          </Text>
          <Text style={styles.introDescription}>
            {language === 'es'
              ? 'En Patapon 3 cada rama cuenta con 7 clases con requisitos específicos de nivel y clase previa para desbloquearse. Toca cualquier diagrama para ampliarlo con zoom interactivo.'
              : 'In Patapon 3 each branch features 7 hero classes with specific level and predecessor class unlock requirements. Tap any tree to inspect it with interactive zoom.'}
          </Text>
        </View>

        {/* Índice Desplegable */}
        <View style={styles.indexWrapper}>
          <CollapsibleIndex
            items={indexItems}
            onSelectSection={scrollToSection}
            titleEs="Índice de Ramas"
            titleEn="Branches Index"
          />
        </View>

        {/* Tarjetas de Árboles */}
        {TREE_SECTIONS.map((sec) => {
          const title = language === 'es' ? sec.titleEs : sec.titleEn;
          const summary = language === 'es' ? sec.summaryEs : sec.summaryEn;
          const heroList = language === 'es' ? sec.heroListEs : sec.heroListEn;
          const badge = language === 'es' ? sec.badgeEs : sec.badgeEn;
          const imageSource = getAssetSource(sec.assetKey);
          const expectedFile = getExpectedFileName(sec.assetKey);
          const relativePath = ASSET_FILE_PATHS[sec.assetKey];

          return (
            <View
              key={sec.id}
              style={[styles.treeCard, { borderColor: sec.accentColor }]}
              onLayout={(e) => {
                sectionPositions.current[sec.id] = e.nativeEvent.layout.y;
              }}
            >
              {/* Encabezado de la Tarjeta */}
              <View style={styles.cardHeader}>
                <View style={styles.cardHeaderTitleRow}>
                  <View style={[styles.colorBar, { backgroundColor: sec.accentColor }]} />
                  <Text style={styles.cardTitle}>{title}</Text>
                  <View style={[styles.badgeContainer, { borderColor: sec.accentColor }]}>
                    <Text style={[styles.badgeText, { color: sec.accentColor }]}>{badge}</Text>
                  </View>
                </View>
                <Text style={styles.cardSummary}>{summary}</Text>
                <Text style={styles.heroListText}>
                  <Text style={{ color: sec.accentColor, fontWeight: '700' }}>
                    {language === 'es' ? 'Clases: ' : 'Classes: '}
                  </Text>
                  {heroList}
                </Text>
              </View>

              {/* Visor / Placeholder de la Imagen */}
              <TouchableOpacity
                style={[
                  styles.imageContainer,
                  { height: previewHeight, borderColor: theme.colors.border },
                ]}
                activeOpacity={0.85}
                onPress={() => handleOpenZoom(sec)}
              >
                {imageSource ? (
                  <Image
                    source={imageSource}
                    style={styles.treeImage}
                    resizeMode="contain"
                  />
                ) : (
                  <View style={styles.placeholderBox}>
                    <Text style={styles.placeholderIcon}>🌳</Text>
                    <Text style={styles.placeholderTitle}>{title}</Text>
                    <Text style={styles.placeholderSubtitle}>
                      {language === 'es' ? 'Diagrama de Evolución' : 'Evolution Diagram'}
                    </Text>
                    <View style={styles.pathBadge}>
                      <Text style={styles.pathBadgeText}>📁 {relativePath}</Text>
                    </View>
                    <Text style={styles.fileHint}>
                      {language === 'es'
                        ? `Nombre de archivo: ${expectedFile}`
                        : `Expected file: ${expectedFile}`}
                    </Text>
                  </View>
                )}

                {/* Botón flotante para ampliar */}
                <View style={styles.zoomPill}>
                  <Text style={styles.zoomPillIcon}>🔍</Text>
                  <Text style={styles.zoomPillText}>
                    {language === 'es' ? 'Tocar para ampliar' : 'Tap to zoom'}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>

      {/* Modal de Zoom a Pantalla Completa */}
      <Modal
        visible={modalVisible}
        transparent={false}
        animationType="fade"
        onRequestClose={handleCloseZoom}
      >
        <SafeAreaView style={styles.modalSafeArea} edges={['top', 'bottom', 'left', 'right']}>
          <StatusBar barStyle="light-content" />

          {/* Barra Superior del Modal */}
          <View style={styles.modalHeader}>
            <View style={styles.modalTitleContainer}>
              {activeSection && (
                <>
                  <View
                    style={[
                      styles.modalColorDot,
                      { backgroundColor: activeSection.accentColor },
                    ]}
                  />
                  <Text style={styles.modalTitle} numberOfLines={1}>
                    {language === 'es' ? activeSection.titleEs : activeSection.titleEn}
                  </Text>
                </>
              )}
            </View>

            {/* Botón Cerrar */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleCloseZoom}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Close"
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Controles de Zoom */}
          <View style={styles.zoomControlsBar}>
            <View style={styles.scaleButtonsGroup}>
              <TouchableOpacity
                style={[
                  styles.controlButton,
                  scaleIndex === 0 && styles.controlButtonDisabled,
                ]}
                onPress={handleZoomOut}
                disabled={scaleIndex === 0}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.controlButtonText,
                    scaleIndex === 0 && styles.controlButtonTextDisabled,
                  ]}
                >
                  −
                </Text>
              </TouchableOpacity>

              <View style={styles.scaleDisplay}>
                <Text style={styles.scaleDisplayText}>{currentScale.toFixed(1)}x</Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.controlButton,
                  scaleIndex === ZOOM_SCALES.length - 1 && styles.controlButtonDisabled,
                ]}
                onPress={handleZoomIn}
                disabled={scaleIndex === ZOOM_SCALES.length - 1}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.controlButtonText,
                    scaleIndex === ZOOM_SCALES.length - 1 && styles.controlButtonTextDisabled,
                  ]}
                >
                  +
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.resetButton}
                onPress={handleZoomReset}
                activeOpacity={0.7}
              >
                <Text style={styles.resetButtonText}>Reset</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.scaleLevelsIndicator}>
              {ZOOM_SCALES.map((scale, idx) => (
                <TouchableOpacity
                  key={scale}
                  style={[
                    styles.scaleChip,
                    scaleIndex === idx && styles.scaleChipActive,
                  ]}
                  onPress={() => setScaleIndex(idx)}
                >
                  <Text
                    style={[
                      styles.scaleChipText,
                      scaleIndex === idx && styles.scaleChipTextActive,
                    ]}
                  >
                    {scale}x
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Área de Visualización Bidireccional */}
          <View style={styles.viewerContainer}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={true}
              maximumZoomScale={3}
              minimumZoomScale={1}
              contentContainerStyle={styles.scrollContentCenter}
            >
              <ScrollView
                showsVerticalScrollIndicator={true}
                contentContainerStyle={styles.scrollContentCenter}
              >
                {activeSection && (
                  <>
                    {getAssetSource(activeSection.assetKey) ? (
                      <Image
                        source={getAssetSource(activeSection.assetKey)!}
                        style={{
                          width: modalBaseWidth * currentScale,
                          height: modalBaseHeight * currentScale,
                        }}
                        resizeMode="contain"
                      />
                    ) : (
                      <View
                        style={[
                          styles.modalPlaceholderBox,
                          {
                            width: modalBaseWidth * currentScale,
                            minHeight: modalBaseHeight * currentScale,
                            borderColor: activeSection.accentColor,
                          },
                        ]}
                      >
                        <Text style={styles.modalPlaceholderIcon}>🌳</Text>
                        <Text style={styles.modalPlaceholderTitle}>
                          {language === 'es'
                            ? activeSection.titleEs
                            : activeSection.titleEn}
                        </Text>
                        <Text style={styles.modalPlaceholderSubtitle}>
                          {language === 'es'
                            ? 'Diagrama de Evolución Completo'
                            : 'Full Class Evolution Diagram'}
                        </Text>
                        <View style={styles.modalPathBadge}>
                          <Text style={styles.modalPathBadgeText}>
                            📁 {ASSET_FILE_PATHS[activeSection.assetKey]}
                          </Text>
                        </View>
                        <Text style={styles.modalPlaceholderHint}>
                          {language === 'es'
                            ? `Para visualizar el diagrama en este visor:\n1. Coloca ${getExpectedFileName(
                                activeSection.assetKey
                              )} en assets/images/tips/\n2. Descomenta la línea de '${
                                activeSection.assetKey
                              }' en constants/assets.ts`
                            : `To display the diagram in this viewer:\n1. Place ${getExpectedFileName(
                                activeSection.assetKey
                              )} in assets/images/tips/\n2. Uncomment '${
                                activeSection.assetKey
                              }' in constants/assets.ts`}
                        </Text>
                        <View style={styles.scaleBadgePill}>
                          <Text style={styles.scaleBadgePillText}>
                            {language === 'es' ? 'Escala actual: ' : 'Current scale: '}
                            {currentScale.toFixed(1)}x
                          </Text>
                        </View>
                      </View>
                    )}
                  </>
                )}
              </ScrollView>
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>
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
  introCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  introTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 6,
  },
  introDescription: {
    fontSize: 13,
    color: theme.colors.textMuted,
    lineHeight: 18,
  },
  indexWrapper: {
    marginBottom: theme.spacing.md,
  },
  treeCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1.5,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  cardHeader: {
    marginBottom: theme.spacing.sm,
  },
  cardHeaderTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  colorBar: {
    width: 4,
    height: 18,
    borderRadius: 2,
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
    flex: 1,
  },
  badgeContainer: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.surfaceLight,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  cardSummary: {
    fontSize: 12,
    color: theme.colors.textMuted,
    lineHeight: 17,
    marginBottom: 6,
  },
  heroListText: {
    fontSize: 12,
    color: theme.colors.text,
    lineHeight: 17,
  },
  imageContainer: {
    width: '100%',
    backgroundColor: '#0F0F14',
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  treeImage: {
    width: '100%',
    height: '100%',
  },
  placeholderBox: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
  },
  placeholderIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  placeholderTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 2,
  },
  placeholderSubtitle: {
    fontSize: 12,
    color: theme.colors.textMuted,
    marginBottom: 8,
  },
  pathBadge: {
    backgroundColor: theme.colors.surfaceLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 6,
  },
  pathBadgeText: {
    fontSize: 11,
    color: theme.colors.accentYellow,
    fontFamily: 'monospace',
  },
  fileHint: {
    fontSize: 11,
    color: theme.colors.textMuted,
  },
  zoomPill: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(28, 28, 36, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  zoomPillIcon: {
    fontSize: 12,
    marginRight: 5,
  },
  zoomPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.text,
  },

  // Estilos del Modal
  modalSafeArea: {
    flex: 1,
    backgroundColor: '#0D0D11',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    backgroundColor: '#16161D',
  },
  modalTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  modalColorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  closeButtonText: {
    fontSize: 16,
    color: theme.colors.text,
    fontWeight: '700',
  },

  // Barra de Controles de Zoom
  zoomControlsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 8,
    backgroundColor: '#1A1A22',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  scaleButtonsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  controlButton: {
    width: 32,
    height: 32,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.surfaceLight,
    borderWidth: 1,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButtonDisabled: {
    opacity: 0.35,
  },
  controlButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
  },
  controlButtonTextDisabled: {
    color: theme.colors.textMuted,
  },
  scaleDisplay: {
    paddingHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scaleDisplayText: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.accentYellow,
    fontFamily: 'monospace',
  },
  resetButton: {
    paddingHorizontal: 10,
    height: 32,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.surfaceLight,
    borderWidth: 1,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.textMuted,
  },
  scaleLevelsIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  scaleChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  scaleChipActive: {
    backgroundColor: theme.colors.accentYellow,
    borderColor: theme.colors.accentYellow,
  },
  scaleChipText: {
    fontSize: 11,
    color: theme.colors.textMuted,
    fontWeight: '600',
  },
  scaleChipTextActive: {
    color: '#121216',
    fontWeight: '700',
  },

  // Área de scroll del visor
  viewerContainer: {
    flex: 1,
    backgroundColor: '#0A0A0E',
  },
  scrollContentCenter: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.md,
  },
  modalPlaceholderBox: {
    backgroundColor: '#14141B',
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    padding: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalPlaceholderIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  modalPlaceholderTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 4,
  },
  modalPlaceholderSubtitle: {
    fontSize: 13,
    color: theme.colors.textMuted,
    marginBottom: 12,
  },
  modalPathBadge: {
    backgroundColor: '#1E1E28',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 12,
  },
  modalPathBadgeText: {
    fontSize: 12,
    color: theme.colors.accentYellow,
    fontFamily: 'monospace',
  },
  modalPlaceholderHint: {
    fontSize: 12,
    color: theme.colors.textMuted,
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 14,
  },
  scaleBadgePill: {
    backgroundColor: theme.colors.surfaceLight,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  scaleBadgePillText: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.accentOrange,
  },
});
