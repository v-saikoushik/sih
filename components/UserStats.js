import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const UserStats = () => (
  <View>
    <Text style={styles.sectionHeader}>User Activity Overview</Text>
    <View style={styles.statsRow}>
      <StatCard title="Total Tickets Raised" value="25" />
      <StatCard title="Tickets Resolved" value="20" valueColor="#1877F2" />
    </View>
    <View style={styles.statsRow}>
      <StatCard title="Active Tickets" value="5" />
      <View style={[styles.statCard, { flexDirection: 'row', alignItems: 'center' }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10 }}>
          <MaterialIcons name="emoji-events" size={20} color="#FFD700" />
          <Text style={styles.achievement}>Gold</Text>
        </View>
      </View>
    </View>
  </View>
);

const StatCard = ({ title, value, valueColor }) => (
  <View style={styles.statCard}>
    <Text style={styles.statTitle}>{title}</Text>
    <Text style={[styles.statValue, valueColor && { color: valueColor }]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  sectionHeader: {
    fontSize: 16, fontWeight: 'bold', color: '#222',
    marginTop: 26, marginBottom: 6, marginHorizontal: 18,
  },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    marginHorizontal: 18, marginBottom: 7,
  },
  statCard: {
    backgroundColor: '#F4F6F9', borderRadius: 11,
    padding: 18, flex: 1, alignItems: 'flex-start', margin: 4,
  },
  statTitle: { fontSize: 13, color: '#999', marginBottom: 2 },
  statValue: { fontSize: 22, fontWeight: 'bold', color: '#232323' },
  achievement: { fontSize: 17, fontWeight: 'bold', color: '#222', marginLeft: 6 },
});

export default UserStats;
