import React from 'react';
import { View, Text, ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '../constants/theme';

export interface ColumnDef<T> {
  key: string;
  title: string;
  width?: number;
  minWidth?: number;
  align?: 'left' | 'center' | 'right';
  render?: (item: T, index: number) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  keyExtractor: (item: T, index: number) => string;
  emptyText?: string;
  accentHeaderColor?: string;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  emptyText = 'No hay datos disponibles.',
  accentHeaderColor,
}: DataTableProps<T>) {
  if (data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{emptyText}</Text>
      </View>
    );
  }

  // Ancho total mínimo calculado de la tabla
  const minTableWidth = columns.reduce((acc, col) => acc + (col.width || col.minWidth || 120), 0);

  return (
    <View style={styles.outerCard}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={true}
        bounces={false}
      >
        <View style={[styles.tableContainer, { minWidth: minTableWidth }]}>
          {/* Cabecera */}
          <View
            style={[
              styles.headerRow,
              accentHeaderColor ? { borderTopColor: accentHeaderColor, borderTopWidth: 2 } : null,
            ]}
          >
            {columns.map((col) => {
              const alignItems: ViewStyle['alignItems'] =
                col.align === 'center'
                  ? 'center'
                  : col.align === 'right'
                  ? 'flex-end'
                  : 'flex-start';

              const colStyle: ViewStyle = {
                width: col.width,
                minWidth: col.minWidth || 100,
                alignItems,
              };

              return (
                <View key={col.key} style={[styles.headerCell, colStyle]}>
                  <Text
                    style={[
                      styles.headerText,
                      col.align === 'center'
                        ? { textAlign: 'center' }
                        : col.align === 'right'
                        ? { textAlign: 'right' }
                        : { textAlign: 'left' },
                    ]}
                  >
                    {col.title}
                  </Text>
                </View>
              );
            })}
          </View>

          {/* Filas */}
          {data.map((item, rowIndex) => {
            const isEven = rowIndex % 2 === 0;

            return (
              <View
                key={keyExtractor(item, rowIndex)}
                style={[
                  styles.dataRow,
                  isEven ? styles.dataRowEven : styles.dataRowOdd,
                  rowIndex === data.length - 1 ? styles.dataRowLast : null,
                ]}
              >
                {columns.map((col) => {
                  const alignItems: ViewStyle['alignItems'] =
                    col.align === 'center'
                      ? 'center'
                      : col.align === 'right'
                      ? 'flex-end'
                      : 'flex-start';

                  const colStyle: ViewStyle = {
                    width: col.width,
                    minWidth: col.minWidth || 100,
                    alignItems,
                  };

                  return (
                    <View key={col.key} style={[styles.dataCell, colStyle]}>
                      {col.render ? (
                        col.render(item, rowIndex)
                      ) : (
                        <Text
                          style={[
                            styles.cellText,
                            col.align === 'center'
                              ? { textAlign: 'center' }
                              : col.align === 'right'
                              ? { textAlign: 'right' }
                              : { textAlign: 'left' },
                          ]}
                        >
                          {String((item as any)[col.key] ?? '-')}
                        </Text>
                      )}
                    </View>
                  );
                })}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  outerCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 2,
  },
  tableContainer: {
    flexDirection: 'column',
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surfaceElevated,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    paddingVertical: 10,
  },
  headerCell: {
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  headerText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
    color: theme.colors.accentOrange,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  dataRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    paddingVertical: 10,
    alignItems: 'center',
  },
  dataRowEven: {
    backgroundColor: theme.colors.surface,
  },
  dataRowOdd: {
    backgroundColor: '#171922',
  },
  dataRowLast: {
    borderBottomWidth: 0,
  },
  dataCell: {
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  cellText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13.5,
    color: theme.colors.textPrimary,
    lineHeight: 19,
  },
  emptyContainer: {
    padding: 24,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    marginVertical: 8,
  },
  emptyText: {
    fontFamily: theme.fonts.bodyRegular,
    fontSize: 13.5,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});
