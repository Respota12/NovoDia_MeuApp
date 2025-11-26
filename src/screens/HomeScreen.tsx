import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../theme/colors';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DailyFit</Text>
      <Text style={styles.subtitle}>Seu companheiro de bem-estar</Text>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/habitos')}>
        <Text style={styles.botaoTexto}>Hábitos</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/cadastro')}>
        <Text style={styles.botaoTexto}>Cadastro</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/relatorio')}>
        <Text style={styles.botaoTexto}>Relatório</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/login')}>
        <Text style={styles.botaoTexto}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/usuarios')}>
        <Text style={styles.botaoTexto}>Usuários</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: COLORS.bg, padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 10, color: COLORS.primary },
  subtitle: { fontSize: 16, marginBottom: 20, color: COLORS.text },
  botao: { backgroundColor: COLORS.primary, padding: 12, borderRadius: 8, marginBottom: 10, width: "80%", alignItems: "center" },
  botaoTexto: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
