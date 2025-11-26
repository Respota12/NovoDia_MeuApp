import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../theme/colors';

export default function Saude() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saúde</Text>
      <Text style={styles.subtitulo}>
        Aqui você terá acesso a conteúdos de saúde e bem-estar.
      </Text>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/boasvindas')}>
        <Text style={styles.textoBotao}>Voltar para Boas-Vindas</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/login')}>
        <Text style={styles.textoBotao}>Ir para Login</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/cadastro')}>
        <Text style={styles.textoBotao}>Ir para Cadastro</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20, 
    backgroundColor: (COLORS?.bg) || '#f2f2f2' 
  },
  title: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: (COLORS?.primary) || '#2e7d32', 
    marginBottom: 20 
  },
  subtitulo: { 
    fontSize: 16, 
    color: (COLORS?.text) || '#555', 
    textAlign: 'center', 
    marginBottom: 30 
  },
  botao: { 
    backgroundColor: (COLORS?.primary) || '#2e7d32', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 12, 
    alignItems: 'center', 
    width: '70%' 
  },
  textoBotao: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
});
