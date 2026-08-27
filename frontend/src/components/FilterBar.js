import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

const STATUS_TABS = [
  { id: 'all', label: 'All Tasks' },
  { id: 'active', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
];

const CATEGORIES = ['All', 'Work', 'Personal', 'Shopping', 'Health', 'General'];

export default function FilterBar({
  currentStatus,
  onStatusChange,
  currentCategory,
  onCategoryChange,
  completedCount,
  onClearCompleted,
}) {
  return (
    <View style={styles.container}>
      {/* Top Status Tabs & Clear Completed */}
      <View style={styles.tabsRow}>
        <View style={styles.tabsGroup}>
          {STATUS_TABS.map((tab) => {
            const isActive = currentStatus === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                style={[styles.tabButton, isActive && styles.tabButtonActive]}
                onPress={() => onStatusChange(tab.id)}
                activeOpacity={0.7}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {completedCount > 0 && currentStatus === 'completed' && (
          <TouchableOpacity
            style={styles.clearBtn}
            onPress={onClearCompleted}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={13} color={COLORS.danger} />
            <Text style={styles.clearBtnText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Horizontal Category Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesScroll}
      >
        {CATEGORIES.map((cat) => {
          const isSelected = currentCategory === cat;
          const config = cat !== 'All' ? COLORS.categories[cat] : null;

          return (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryChip,
                isSelected && styles.categoryChipSelected,
                isSelected && config ? { borderColor: config.color } : null,
              ]}
              onPress={() => onCategoryChange(cat)}
              activeOpacity={0.7}
            >
              {config && (
                <Ionicons
                  name={config.icon}
                  size={14}
                  color={isSelected ? config.color : COLORS.textSecondary}
                  style={styles.chipIcon}
                />
              )}
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.categoryTextSelected,
                  isSelected && config ? { color: config.color } : null,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.md,
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  tabsGroup: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tabButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
  },
  tabButtonActive: {
    backgroundColor: COLORS.surfaceLight,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.text,
    fontWeight: '700',
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.dangerLight,
  },
  clearBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.danger,
  },
  categoriesScroll: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 4,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryChipSelected: {
    backgroundColor: COLORS.surfaceLight,
    borderColor: COLORS.primary,
  },
  chipIcon: {
    marginRight: 5,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  categoryTextSelected: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});
