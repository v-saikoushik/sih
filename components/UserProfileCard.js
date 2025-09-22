import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const UserProfileCard = () => (
  <View style={styles.profileCard}>
    <Image
      source={require('../assets/manimg.png')}
      style={styles.avatar}
    />
    <Text style={styles.name}>Arjun Sharma</Text>
    <Text style={styles.email}>arjun.sharma@email.com</Text>
    <TouchableOpacity style={styles.editProfileBtn}>
      <Text style={styles.editProfileText}>Edit Profile</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  profileCard: {
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 14,
    marginTop: 10,
    borderRadius: 16,
    padding: 22,
    elevation: 2,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    marginBottom: 14,
    backgroundColor: '#eee',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
  },
  email: {
    fontSize: 15,
    color: '#888',
    marginVertical: 3,
  },
  editProfileBtn: {
    backgroundColor: '#1877F2',
    paddingHorizontal: 32,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 15,
  },
  editProfileText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default UserProfileCard;
