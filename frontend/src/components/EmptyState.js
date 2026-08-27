import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function EmptyState({
  isFiltered,
  onAction,
  onResetFilters,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons
          name={isFiltered ? 'filter-outline' : 'sparkles-outline'}
          size={42}
          color={COLORS.primary}
        />
      </View>

      <Text style={styles.title}>
        {isFiltered ? 'No matching tasks' : 'All clear for now!'}
      </Text>

      <Text style={styles.description}>
        {isFiltered
          ? 'Try adjusting your filters, search term, or selected category.'
          : 'Stay organized and focused. Tap below to create your first task.'}
      </Text>

      {isFiltered ? (
        <TouchableOpacity
          style={styles.actionButtonSecondary}
          onPress={onResetFilters}
          activeOpacity={0.8}
        >
          <Ionicons name="refresh" size={16} color={COLORS.primary} />
          <Text style={styles.actionButtonTextSecondary}>Reset Filters</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.actionButton}
          onPress={onAction}
          activeOpacity={0.8}
        >
          <Ionicons name="add-circle" size={18} color={COLORS.white} />
          <Text style={styles.actionButtonText}>Create New Task</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  description: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: SPACING.lg,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 12,
    borderRadius: RADIUS.md,
  },
  actionButtonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },
  actionButtonSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 12,
    borderRadius: RADIUS.md,
  },
  actionButtonTextSecondary: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
});
