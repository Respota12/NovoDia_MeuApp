import { Slot } from 'expo-router';
import {
  SafeAreaView,
  StyleSheet,
  StatusBar,
  ScrollView,
  Platform,
  View,
} from 'react-native';
import { COLORS } from '../theme/colors'; // se estiver usando tema

export default function PublicLayout() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
        backgroundColor={COLORS?.bg || '#fff'}
      />
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Slot />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS?.bg || '#fff',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});

