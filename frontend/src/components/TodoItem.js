import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

export default function TodoItem({
  todo,
  onToggle,
  onEdit,
  onDelete,
}) {
  const isCompleted = todo.completed;
  const priorityConfig = COLORS.priority[todo.priority?.toLowerCase()] || COLORS.priority.medium;
  const categoryConfig = COLORS.categories[todo.category] || COLORS.categories.General;

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } catch {
      return null;
    }
  };

  const formattedDueDate = formatDate(todo.dueDate);

  return (
    <View style={[styles.card, isCompleted && styles.cardCompleted]}>
      <View style={styles.contentRow}>
        {/* Checkbox button */}
        <TouchableOpacity
          style={[
            styles.checkbox,
            isCompleted && styles.checkboxCompleted,
          ]}
          onPress={() => onToggle(todo._id)}
          activeOpacity={0.7}
        >
          {isCompleted && (
            <Ionicons name="checkmark" size={16} color={COLORS.white} />
          )}
        </TouchableOpacity>

        {/* Task Details */}
        <View style={styles.detailsContainer}>
          <Text
            style={[
              styles.title,
              isCompleted && styles.titleCompleted,
            ]}
            numberOfLines={2}
          >
            {todo.title}
          </Text>

          {todo.description ? (
            <Text
              style={[
                styles.description,
                isCompleted && styles.descriptionCompleted,
              ]}
              numberOfLines={2}
            >
              {todo.description}
            </Text>
          ) : null}

          {/* Badges row: Category, Priority, Due Date */}
          <View style={styles.badgesRow}>
            {/* Category tag */}
            <View style={[styles.badge, { backgroundColor: categoryConfig.bg }]}>
              <Ionicons name={categoryConfig.icon} size={11} color={categoryConfig.color} />
              <Text style={[styles.badgeText, { color: categoryConfig.color }]}>
                {todo.category || 'General'}
              </Text>
            </View>

            {/* Priority tag */}
            <View
              style={[
                styles.badge,
                { backgroundColor: priorityConfig.bg, borderColor: priorityConfig.border, borderWidth: 1 },
              ]}
            >
              <Text style={[styles.badgeText, { color: priorityConfig.color, fontWeight: '700' }]}>
                {priorityConfig.label}
              </Text>
            </View>

            {/* Due Date tag */}
            {formattedDueDate && (
              <View style={styles.dueDateBadge}>
                <Ionicons name="calendar-outline" size={11} color={COLORS.textSecondary} />
                <Text style={styles.dueDateText}>{formattedDueDate}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Action buttons (Edit, Delete) */}
        <View style={styles.actionsColumn}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onEdit(todo)}
            activeOpacity={0.7}
          >
            <Ionicons name="create-outline" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={() => onDelete(todo._id)}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surfaceCard,
    borderRadius: RADIUS.md,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  cardCompleted: {
    opacity: 0.7,
    backgroundColor: COLORS.surface,
    borderColor: COLORS.surfaceLight,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    marginRight: SPACING.sm + 4,
  },
  checkboxCompleted: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  detailsContainer: {
    flex: 1,
    paddingRight: SPACING.sm,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 20,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.textMuted,
  },
  description: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  descriptionCompleted: {
    color: COLORS.textDisabled,
    textDecorationLine: 'line-through',
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  dueDateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceLight,
  },
  dueDateText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  actionsColumn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginLeft: 4,
  },
  actionButton: {
    padding: 6,
    borderRadius: RADIUS.sm,
  },
  deleteButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
  },
});
