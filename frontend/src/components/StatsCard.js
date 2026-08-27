import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

export default function StatsCard({ stats, totalTasks, completedTasks }) {
  const total = stats?.total ?? totalTasks ?? 0;
  const completed = stats?.completed ?? completedTasks ?? 0;
  const pending = stats?.active ?? (total - completed);
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const highPriority = stats?.priorities?.high ?? 0;

  return (
    <View style={styles.card}>
      <View style={styles.topSection}>
        <View>
          <Text style={styles.cardSubtitle}>TASK PROGRESS</Text>
          <Text style={styles.cardTitle}>
            {completed} of {total} completed
          </Text>
        </View>
        <View style={styles.percentageBadge}>
          <Text style={styles.percentageText}>{percentage}%</Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${percentage}%` }]} />
      </View>

      {/* Metrics Grid */}
      <View style={styles.metricsRow}>
        <View style={styles.metricItem}>
          <View style={[styles.metricIconBox, { backgroundColor: 'rgba(99, 102, 241, 0.12)' }]}>
            <Ionicons name="list" size={14} color={COLORS.primary} />
          </View>
          <View>
            <Text style={styles.metricNumber}>{total}</Text>
            <Text style={styles.metricLabel}>Total</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricItem}>
          <View style={[styles.metricIconBox, { backgroundColor: COLORS.successLight }]}>
            <Ionicons name="checkmark-circle" size={14} color={COLORS.success} />
          </View>
          <View>
            <Text style={styles.metricNumber}>{completed}</Text>
            <Text style={styles.metricLabel}>Done</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricItem}>
          <View style={[styles.metricIconBox, { backgroundColor: COLORS.warningLight }]}>
            <Ionicons name="time" size={14} color={COLORS.warning} />
          </View>
          <View>
            <Text style={styles.metricNumber}>{pending}</Text>
            <Text style={styles.metricLabel}>Pending</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricItem}>
          <View style={[styles.metricIconBox, { backgroundColor: COLORS.dangerLight }]}>
            <Ionicons name="flame" size={14} color={COLORS.danger} />
          </View>
          <View>
            <Text style={styles.metricNumber}>{highPriority}</Text>
            <Text style={styles.metricLabel}>Urgent</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surfaceCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.medium,
  },
  topSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  cardSubtitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
  },
  percentageBadge: {
    backgroundColor: COLORS.primaryGlow,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.4)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
  },
  percentageText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primary,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.round,
    overflow: 'hidden',
    marginVertical: SPACING.sm,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.round,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.sm,
    paddingTop: SPACING.xs,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metricIconBox: {
    width: 26,
    height: 26,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricNumber: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  metricLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: COLORS.border,
  },
});
