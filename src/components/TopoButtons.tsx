import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../theme/colors';

export default function TopoButtons() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.botao}>
        <Text style={styles.texto}>Voltar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.replace('/logado/perfil')} style={styles.botao}>
        <Text style={styles.texto}>Perfil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  botao: {
    backgroundColor: COLORS.primary,
    padding: 10,
    borderRadius: 8,
  },
  texto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
