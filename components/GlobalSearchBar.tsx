import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Keyboard,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useLanguage } from '../contexts/LanguageContext';
import { theme } from '../constants/theme';
import {
  GLOBAL_SEARCH_ITEMS,
  SearchableItem,
  normalizeSearchString,
} from '../constants/navigationIndex';
import { getAssetSource, getExpectedFileName } from '../constants/assets';

export const GlobalSearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();
  const { language, t } = useLanguage();

  const results = useMemo<SearchableItem[]>(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];

    const normalizedQuery = normalizeSearchString(trimmed);

    return GLOBAL_SEARCH_ITEMS.filter((item) => {
      // 1. Coincidencia directa por término en ES o EN
      const matchNameEs = normalizeSearchString(item.nameEs).includes(normalizedQuery);
      const matchNameEn = normalizeSearchString(item.nameEn).includes(normalizedQuery);
      const matchSectionEs = normalizeSearchString(item.parentSectionEs).includes(normalizedQuery);
      const matchSectionEn = normalizeSearchString(item.parentSectionEn).includes(normalizedQuery);

      // 2. Coincidencia por términos clave adicionales (ramas, tipos, aliases)
      const matchTerms = item.searchTerms.some((term) =>
        term.includes(normalizedQuery)
      );

      return matchNameEs || matchNameEn || matchSectionEs || matchSectionEn || matchTerms;
    });
  }, [query]);

  const handleSelect = (item: SearchableItem) => {
    setQuery('');
    setIsFocused(false);
    Keyboard.dismiss();
    router.push(item.route as any);
  };

  const handleClear = () => {
    setQuery('');
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputContainerFocused,
        ]}
      >
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.input}
          placeholder={t.common.searchPlaceholder}
          placeholderTextColor={theme.colors.textMuted}
          value={query}
          onChangeText={setQuery}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            // Se retrasa el blur para permitir que el onPress del item se dispare
            setTimeout(() => setIsFocused(false), 200);
          }}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity
            onPress={handleClear}
            style={styles.clearButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Menú desplegable flotante de resultados en árbol */}
      {isFocused && query.trim().length > 0 && (
        <View style={styles.dropdown}>
          {results.length > 0 ? (
            <FlatList
              data={results}
              keyExtractor={(item) => item.id}
              keyboardShouldPersistTaps="handled"
              style={styles.list}
              renderItem={({ item }) => {
                const parentSection =
                  language === 'es' ? item.parentSectionEs : item.parentSectionEn;
                const itemName = language === 'es' ? item.nameEs : item.nameEn;
                const imageSource = getAssetSource(item.assetKey);
                const initials = itemName.substring(0, 2).toUpperCase();

                return (
                  <TouchableOpacity
                    style={styles.resultItem}
                    onPress={() => handleSelect(item)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.itemIconContainer}>
                      {imageSource ? (
                        <Image
                          source={imageSource}
                          style={styles.itemImage}
                          resizeMode="contain"
                        />
                      ) : (
                        <View style={styles.itemFallbackCircle}>
                          <Text style={styles.itemFallbackText}>{initials}</Text>
                        </View>
                      )}
                    </View>

                    <View style={styles.resultTextContainer}>
                      <View style={styles.treePathRow}>
                        <Text style={styles.treeRoot}>Patapon 3</Text>
                        <Text style={styles.treeSeparator}>›</Text>
                        <Text style={styles.treeSection}>{parentSection}</Text>
                        <Text style={styles.treeSeparator}>›</Text>
                        <Text style={styles.treeLeaf}>{itemName}</Text>
                      </View>
                      {__DEV__ && !imageSource && (
                        <Text style={styles.debugFileHint}>
                          {getExpectedFileName(item.assetKey)}
                        </Text>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              }}
            />
          ) : (
            <View style={styles.noResultsContainer}>
              <Text style={styles.noResultsText}>
                {t.common.noResults} "{query}"
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 100,
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: 12,
    height: 48,
  },
  inputContainerFocused: {
    borderColor: theme.colors.accentOrange,
    shadowColor: theme.colors.accentOrange,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 4,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 14,
    paddingVertical: 0,
  },
  clearButton: {
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearIcon: {
    fontSize: 14,
    color: theme.colors.textMuted,
    fontWeight: 'bold',
  },
  dropdown: {
    position: 'absolute',
    top: 52,
    left: 0,
    right: 0,
    maxHeight: 280,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 200,
    overflow: 'hidden',
  },
  list: {
    flexGrow: 0,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  itemIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  itemImage: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  itemFallbackCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemFallbackText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: theme.colors.accentOrange,
  },
  resultTextContainer: {
    flex: 1,
  },
  treePathRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  treeRoot: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontWeight: '500',
  },
  treeSeparator: {
    fontSize: 12,
    color: theme.colors.accentOrange,
    marginHorizontal: 5,
    fontWeight: 'bold',
  },
  treeSection: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontWeight: '500',
  },
  treeLeaf: {
    fontSize: 13,
    color: theme.colors.text,
    fontWeight: '700',
  },
  debugFileHint: {
    fontSize: 9,
    color: '#636376',
    marginTop: 2,
    fontFamily: 'monospace',
  },
  noResultsContainer: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noResultsText: {
    fontSize: 13,
    color: theme.colors.textMuted,
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
