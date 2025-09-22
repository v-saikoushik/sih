import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import ProfileHeader from '../../components/ProfileHeader';
import UserProfileCard from '../../components/UserProfileCard';
import UserStats from '../../components/UserStats';
import SettingsList from '../../components/SettingsList';
import BottomNav from '../../components/BottomNav';

const ProfileScreen = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <ProfileHeader />
      <ScrollView showsVerticalScrollIndicator={false}>
        <UserProfileCard />
        <UserStats />
        <SettingsList darkMode={darkMode} onDarkModeToggle={setDarkMode} />
      </ScrollView>
      <BottomNav />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9' },
});

export default ProfileScreen;
