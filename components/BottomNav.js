import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const BottomNav = () => (
  <View style={styles.bottomNav}>
    <NavButton icon="home" label="Home" active={false} />
    <NavButton icon="calendar" label="My Tickets" active={false} />
    <NavButton icon="headphones" label="Support" active={false} />
    <NavButton icon="user" label="Profile" active={true} />
  </View>
);

const NavButton = ({ icon, label, active }) => (
  <TouchableOpacity style={styles.navButton}>
    <Icon name={icon} size={22} color={active ? '#1877F2' : '#7A7A7A'} />
    <Text style={[styles.navLabel, active && { color: '#1877F2' }]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 11,
    paddingHorizontal: 18,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ECECEC',
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
  },
  navLabel: {
    fontSize: 12,
    color: '#7A7A7A',
    marginTop: 3,
    fontWeight: 'bold',
  },
});

export default BottomNav;
