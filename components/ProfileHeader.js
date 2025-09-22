import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const ProfileHeader = () => (
  <View style={styles.header}>
    <TouchableOpacity>
      <Icon name="arrow-left" size={24} color="#000" />
    </TouchableOpacity>
    <Text style={styles.headerTitle}>Profile</Text>
    <View style={{ width: 24 }} />
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 18, backgroundColor: '#fff',
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#222' },
});

export default ProfileHeader;
