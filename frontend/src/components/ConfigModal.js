import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../constants/theme';
import { getBaseUrl, setBaseUrl, todoApi, getDefaultApiUrl } from '../api/todoApi';

export default function ConfigModal({
  visible,
  onClose,
  onConfigSaved,
}) {
  const [apiUrl, setApiUrlState] = useState('');
  const [testStatus, setTestStatus] = useState(null); // { success: boolean, msg: string }
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    if (visible) {
      setApiUrlState(getBaseUrl());
      setTestStatus(null);
    }
  }, [visible]);

  const handleTestConnection = async () => {
    setTesting(true);
    setTestStatus(null);
    try {
      // Temporarily set and test
      await setBaseUrl(apiUrl);
      const res = await todoApi.checkHealth();
      if (res && res.status === 'healthy') {
        setTestStatus({ success: true, msg: 'Connected successfully to Backend API!' });
      } else {
        setTestStatus({ success: true, msg: 'API responded successfully.' });
      }
    } catch (err) {
      setTestStatus({
        success: false,
        msg: `Connection failed: ${err.message || 'Cannot reach server'}`,
      });
    } finally {
      setTesting(false);
    }
  };

  const handleSave = async () => {
    try {
      const saved = await setBaseUrl(apiUrl);
      onConfigSaved(saved);
      onClose();
    } catch (err) {
      setTestStatus({ success: false, msg: err.message });
    }
  };

  const handleResetDefault = () => {
    const def = getDefaultApiUrl();
    setApiUrlState(def);
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.headerTitleRow}>
              <Ionicons name="server-outline" size={20} color={COLORS.primary} />
              <Text style={styles.headerTitle}>Backend API Settings</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.instructions}>
            Specify the Express API base URL. For Web/iOS simulator use <Text style={styles.highlight}>localhost:5000</Text>. For physical devices running Expo Go, use your computer's local Wi-Fi IP (e.g., <Text style={styles.highlight}>http://192.168.1.X:5000</Text>).
          </Text>

          <Text style={styles.label}>API Base URL</Text>
          <TextInput
            style={styles.input}
            value={apiUrl}
            onChangeText={(t) => {
              setApiUrlState(t);
              setTestStatus(null);
            }}
            placeholder="http://localhost:5000/api/todos"
            placeholderTextColor={COLORS.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <View style={styles.presetsRow}>
            <TouchableOpacity style={styles.presetBtn} onPress={handleResetDefault}>
              <Text style={styles.presetBtnText}>Default (Localhost)</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.presetBtn}
              onPress={() => setApiUrlState('http://10.0.2.2:5000/api/todos')}
            >
              <Text style={styles.presetBtnText}>Android Emulator</Text>
            </TouchableOpacity>
          </View>

          {testStatus && (
            <View
              style={[
                styles.statusBox,
                testStatus.success ? styles.statusBoxSuccess : styles.statusBoxError,
              ]}
            >
              <Ionicons
                name={testStatus.success ? 'checkmark-circle' : 'alert-circle'}
                size={16}
                color={testStatus.success ? COLORS.success : COLORS.danger}
              />
              <Text
                style={[
                  styles.statusBoxText,
                  { color: testStatus.success ? COLORS.success : COLORS.danger },
                ]}
              >
                {testStatus.msg}
              </Text>
            </View>
          )}

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.testBtn}
              onPress={handleTestConnection}
              disabled={testing}
            >
              {testing ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : (
                <>
                  <Ionicons name="pulse-outline" size={16} color={COLORS.primary} />
                  <Text style={styles.testBtnText}>Test</Text>
                </>
              )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save & Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
  },
  card: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.medium,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  closeBtn: {
    padding: 4,
  },
  instructions: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: SPACING.md,
  },
  highlight: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    color: COLORS.text,
    fontSize: 14,
  },
  presetsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  presetBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  presetBtnText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 10,
    borderRadius: RADIUS.sm,
    marginTop: SPACING.md,
  },
  statusBoxSuccess: {
    backgroundColor: COLORS.successLight,
  },
  statusBoxError: {
    backgroundColor: COLORS.dangerLight,
  },
  statusBoxText: {
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: SPACING.lg,
  },
  testBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  testBtnText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  saveBtn: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    ...SHADOWS.glow,
  },
  saveBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },
});
