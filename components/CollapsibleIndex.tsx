import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';
import { theme } from '../constants/theme';

export interface IndexItem {
  id: string;
  title: string;
  badge?: string;
  accentColor?: string;
}

interface CollapsibleIndexProps {
  items: IndexItem[];
  onSelectSection: (sectionId: string) => void;
  titleEs?: string;
  titleEn?: string;
}

export const CollapsibleIndex: React.FC<CollapsibleIndexProps> = ({
  items,
  onSelectSection,
  titleEs = 'Índice de contenido',
  titleEn = 'Table of Contents',
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { language } = useLanguage();

  if (items.length === 0) return null;

  const headerTitle = language === 'es' ? titleEs : titleEn;

  const handleItemPress = (id: string) => {
    setIsExpanded(false);
    onSelectSection(id);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.headerButton}
        onPress={() => setIsExpanded((prev) => !prev)}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={headerTitle}
      >
        <View style={styles.headerLeft}>
          <Text style={styles.indexIcon}>📑</Text>
          <Text style={styles.headerTitle}>{headerTitle}</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{items.length}</Text>
          </View>
        </View>
        <Text style={styles.expandIcon}>{isExpanded ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.contentList}>
          {items.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.itemRow,
                index === items.length - 1 && styles.itemRowLast,
              ]}
              onPress={() => handleItemPress(item.id)}
              activeOpacity={0.7}
            >
              <View style={styles.itemLeft}>
                <View
                  style={[
                    styles.bullet,
                    item.accentColor ? { backgroundColor: item.accentColor } : null,
                  ]}
                />
                <Text style={styles.itemTitle}>{item.title}</Text>
              </View>

              {item.badge && (
                <View
                  style={[
                    styles.itemBadge,
                    item.accentColor
                      ? {
                          borderColor: item.accentColor,
                          borderWidth: 1.5,
                          backgroundColor: 'rgba(255, 255, 255, 0.10)',
                        }
                      : null,
                  ]}
                >
                  <Text
                    style={[
                      styles.itemBadgeText,
                      item.accentColor ? { color: item.accentColor, fontWeight: '800' } : null,
                    ]}
                  >
                    {item.badge}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginVertical: 10,
    width: '100%',
    overflow: 'hidden',
  },
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#1E1E28',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indexIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.accentOrange,
    letterSpacing: 0.3,
  },
  countBadge: {
    backgroundColor: theme.colors.surfaceLight,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: theme.borderRadius.full,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  countText: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.colors.textMuted,
  },
  expandIcon: {
    fontSize: 12,
    color: theme.colors.accentOrange,
    fontWeight: 'bold',
  },
  contentList: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#252532',
  },
  itemRowLast: {
    borderBottomWidth: 0,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.accentOrange,
    marginRight: 10,
  },
  itemTitle: {
    fontSize: 13,
    color: theme.colors.text,
    fontWeight: '500',
  },
  itemBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceLight,
  },
  itemBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.colors.textMuted,
  },
});
