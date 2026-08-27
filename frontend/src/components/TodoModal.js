import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

const PRIORITIES = [
  { id: 'low', label: 'Low', color: COLORS.priority.low.color, bg: COLORS.priority.low.bg },
  { id: 'medium', label: 'Medium', color: COLORS.priority.medium.color, bg: COLORS.priority.medium.bg },
  { id: 'high', label: 'High', color: COLORS.priority.high.color, bg: COLORS.priority.high.bg },
];

const CATEGORIES = ['Work', 'Personal', 'Shopping', 'Health', 'General'];

const DUE_DATE_PRESETS = [
  { id: 'none', label: 'No Due Date', days: null },
  { id: 'today', label: 'Today', days: 0 },
  { id: 'tomorrow', label: 'Tomorrow', days: 1 },
  { id: 'next_week', label: 'In 1 Week', days: 7 },
];

export default function TodoModal({
  visible,
  onClose,
  onSubmit,
  initialData = null,
}) {
  const isEditing = !!initialData;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('General');
  const [selectedDuePreset, setSelectedDuePreset] = useState('none');
  const [customDueDate, setCustomDueDate] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Populate or reset form whenever modal opens or initialData changes
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setPriority(initialData.priority || 'medium');
      setCategory(initialData.category || 'General');
      setCompleted(!!initialData.completed);

      if (initialData.dueDate) {
        setCustomDueDate(new Date(initialData.dueDate));
        setSelectedDuePreset('custom');
      } else {
        setSelectedDuePreset('none');
        setCustomDueDate(null);
      }
    } else {
      setTitle('');
      setDescription('');
      setPriority('medium');
      setCategory('General');
      setSelectedDuePreset('none');
      setCustomDueDate(null);
      setCompleted(false);
    }
    setErrorMsg('');
  }, [initialData, visible]);

  const handleSelectPreset = (preset) => {
    setSelectedDuePreset(preset.id);
    if (preset.days === null) {
      setCustomDueDate(null);
    } else {
      const d = new Date();
      d.setDate(d.getDate() + preset.days);
      setCustomDueDate(d);
    }
  };

  const handleSave = () => {
    if (!title.trim()) {
      setErrorMsg('Please enter a task title');
      return;
    }

    const payload = {
      title: title.trim(),
      description: description.trim(),
      priority,
      category,
      dueDate: customDueDate ? customDueDate.toISOString() : null,
      ...(isEditing ? { completed } : {}),
    };

    onSubmit(payload);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.modalContent}>
          {/* Modal Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              {isEditing ? 'Edit Task' : 'New Task'}
            </Text>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <Ionicons name="close" size={22} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.formScroll}>
            {errorMsg ? (
              <View style={styles.errorBanner}>
                <Ionicons name="alert-circle" size={16} color={COLORS.danger} />
                <Text style={styles.errorText}>{errorMsg}</Text>
              </View>
            ) : null}

            {/* Title Input */}
            <Text style={styles.label}>Task Title <Text style={styles.required}>*</Text></Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Complete quarterly financial review"
              placeholderTextColor={COLORS.textMuted}
              value={title}
              onChangeText={(text) => {
                setTitle(text);
                if (errorMsg) setErrorMsg('');
              }}
              maxLength={120}
              autoFocus={!isEditing}
            />

            {/* Description Input */}
            <Text style={styles.label}>Description (optional)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Add additional details, notes or steps..."
              placeholderTextColor={COLORS.textMuted}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              maxLength={500}
            />

            {/* Priority Selector */}
            <Text style={styles.label}>Priority Level</Text>
            <View style={styles.priorityRow}>
              {PRIORITIES.map((p) => {
                const isSelected = priority === p.id;
                return (
                  <TouchableOpacity
                    key={p.id}
                    style={[
                      styles.priorityOption,
                      isSelected && {
                        backgroundColor: p.bg,
                        borderColor: p.color,
                        borderWidth: 1.5,
                      },
                    ]}
                    onPress={() => setPriority(p.id)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.priorityDot, { backgroundColor: p.color }]} />
                    <Text
                      style={[
                        styles.priorityLabel,
                        isSelected && { color: p.color, fontWeight: '700' },
                      ]}
                    >
                      {p.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Category Selector */}
            <Text style={styles.label}>Category</Text>
            <View style={styles.categoryGrid}>
              {CATEGORIES.map((cat) => {
                const isSelected = category === cat;
                const config = COLORS.categories[cat];

                return (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.categoryOption,
                      isSelected && {
                        backgroundColor: config.bg,
                        borderColor: config.color,
                      },
                    ]}
                    onPress={() => setCategory(cat)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={config.icon}
                      size={15}
                      color={isSelected ? config.color : COLORS.textSecondary}
                    />
                    <Text
                      style={[
                        styles.categoryLabel,
                        isSelected && { color: config.color, fontWeight: '700' },
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Due Date Presets */}
            <Text style={styles.label}>Due Date</Text>
            <View style={styles.dueDateGrid}>
              {DUE_DATE_PRESETS.map((preset) => {
                const isSelected = selectedDuePreset === preset.id;
                return (
                  <TouchableOpacity
                    key={preset.id}
                    style={[
                      styles.dueOption,
                      isSelected && styles.dueOptionSelected,
                    ]}
                    onPress={() => handleSelectPreset(preset)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.dueOptionText,
                        isSelected && styles.dueOptionTextSelected,
                      ]}
                    >
                      {preset.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* If Editing, show Status toggle */}
            {isEditing && (
              <View style={styles.statusToggleRow}>
                <Text style={styles.label}>Status</Text>
                <TouchableOpacity
                  style={[styles.statusToggleBtn, completed && styles.statusToggleBtnCompleted]}
                  onPress={() => setCompleted(!completed)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={completed ? 'checkmark-circle' : 'ellipse-outline'}
                    size={18}
                    color={completed ? COLORS.success : COLORS.textMuted}
                  />
                  <Text style={[styles.statusToggleText, completed && { color: COLORS.success }]}>
                    {completed ? 'Completed' : 'Active'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>

          {/* Modal Footer Actions */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleSave}
              activeOpacity={0.8}
            >
              <Ionicons name="checkmark-done" size={18} color={COLORS.white} />
              <Text style={styles.submitBtnText}>
                {isEditing ? 'Save Changes' : 'Create Task'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    paddingTop: SPACING.md,
    paddingBottom: Platform.OS === 'ios' ? 34 : SPACING.md,
    maxHeight: '90%',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  closeBtn: {
    padding: 4,
  },
  formScroll: {
    padding: SPACING.lg,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.dangerLight,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
    gap: 8,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: '500',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 6,
    marginTop: 10,
  },
  required: {
    color: COLORS.danger,
  },
  input: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: 15,
  },
  textArea: {
    minHeight: 70,
    paddingTop: 10,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  priorityLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  dueDateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dueOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dueOptionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryGlow,
  },
  dueOptionText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  dueOptionTextSelected: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  statusToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  statusToggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statusToggleBtnCompleted: {
    backgroundColor: COLORS.successLight,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  statusToggleText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cancelBtnText: {
    color: COLORS.textSecondary,
    fontWeight: '600',
    fontSize: 14,
  },
  submitBtn: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    ...SHADOWS.glow,
  },
  submitBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },
});
