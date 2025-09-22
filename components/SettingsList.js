import React from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const SettingsList = ({ darkMode, onDarkModeToggle }) => (
  <View>
    <Text style={styles.sectionHeader}>Account Settings</Text>
    <View style={styles.settingsList}>
      <SettingsRow label="Change Password" />
      <SettingsRow label="Notification Preferences" />
      <SettingsRow label="Language Selection" />
    </View>

    <Text style={styles.sectionHeader}>App Settings</Text>
    <View style={styles.settingsList}>
      <View style={styles.settingRow}>
        <Text style={styles.settingLabel}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={onDarkModeToggle} />
      </View>
      <SettingsRow label="Privacy & Permissions" />
      <TouchableOpacity style={styles.logoutRow}>
        <Text style={styles.logoutText}>Logout</Text>
        <MaterialIcons name="logout" size={20} color="#EA4335" />
      </TouchableOpacity>
    </View>
  </View>
);

const SettingsRow = ({ label }) => (
  <TouchableOpacity style={styles.settingRow}>
    <Text style={styles.settingLabel}>{label}</Text>
    <Icon name="chevron-right" size={22} color="#B0B0B0" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  sectionHeader: {
    fontSize: 16, fontWeight: 'bold', color: '#222',
    marginTop: 26, marginBottom: 6, marginHorizontal: 18,
  },
  settingsList: { marginHorizontal: 12, marginBottom: 8 },
  settingRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: 17,
    paddingHorizontal: 15,
    borderRadius: 9,
    marginTop: 11,
  },
  settingLabel: { fontSize: 16, color: '#24292F' },
  logoutRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: 17,
    paddingHorizontal: 15,
    borderRadius: 9,
    marginTop: 11,
  },
  logoutText: { fontSize: 17, color: '#EA4335', fontWeight: 'bold' },
});

export default SettingsList;
