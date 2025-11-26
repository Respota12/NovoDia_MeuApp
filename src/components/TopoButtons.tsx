import React from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function TopoButtons() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Button title="Dashboard" onPress={() => router.push('/logado/dashboard')} />
      <Button title="Perfil" onPress={() => router.push('/logado/perfil')} />
      <Button title="Histórico" onPress={() => router.push('/logado/historico')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
});
