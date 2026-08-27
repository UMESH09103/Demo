import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

export default function Header({
  searchQuery,
  onSearchChange,
  onOpenSettings,
  isConnected,
  onOpenAddModal,
}) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <View style={styles.container}>
      {/* Top row with Greeting & Action Icons */}
      <View style={styles.topRow}>
        <View style={styles.titleContainer}>
          <View style={styles.brandRow}>
            <View style={styles.logoIcon}>
              <Ionicons name="checkbox" size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.brandTitle}>Task<Text style={styles.brandHighlight}>Flow</Text></Text>
          </View>
          <Text style={styles.dateText}>{today}</Text>
        </View>

        <View style={styles.actionsRight}>
          {/* Connection status badge */}
          <TouchableOpacity
            style={[styles.statusBadge, isConnected ? styles.statusOnline : styles.statusOffline]}
            onPress={onOpenSettings}
            activeOpacity={0.7}
          >
            <View style={[styles.statusDot, { backgroundColor: isConnected ? COLORS.success : COLORS.danger }]} />
            <Text style={styles.statusText}>{isConnected ? 'API Live' : 'Offline'}</Text>
          </TouchableOpacity>

          {/* Settings / Config button */}
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onOpenSettings}
            accessibilityLabel="API Settings"
          >
            <Ionicons name="settings-outline" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>

          {/* Quick Add Button */}
          <TouchableOpacity
            style={styles.addButton}
            onPress={onOpenAddModal}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={22} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color={COLORS.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search your tasks..."
          placeholderTextColor={COLORS.textMuted}
          value={searchQuery}
          onChangeText={onSearchChange}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => onSearchChange('')} style={styles.clearIcon}>
            <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.md,
    paddingTop: Platform.OS === 'ios' ? 10 : SPACING.md,
    paddingBottom: SPACING.sm,
    backgroundColor: COLORS.background,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  titleContainer: {
    flex: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoIcon: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  brandHighlight: {
    color: COLORS.primary,
  },
  dateText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
    fontWeight: '500',
  },
  actionsRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    gap: 5,
  },
  statusOnline: {
    backgroundColor: COLORS.successLight,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  statusOffline: {
    backgroundColor: COLORS.dangerLight,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.glow,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    height: 46,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    height: '100%',
    padding: 0,
  },
  clearIcon: {
    padding: 4,
  },
});
