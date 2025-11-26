import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../theme/colors';

// Tipagem das rotas válidas
type RotasValidas = '/boasvindas' | '/login' | '/cadastro';

export default function BoasVindas() {
  const router = useRouter();

  const botoes: { rota: RotasValidas; titulo: string }[] = [
    { rota: '/boasvindas', titulo: 'Voltar para início' },
    { rota: '/login', titulo: 'Login' },
    { rota: '/cadastro', titulo: 'Cadastro' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* ⚠️ Confirme se o arquivo existe */}
        <Image source={require('../assets/saude.jpg')} style={styles.icon} />
        <Text style={styles.titulo}>Bem-vindo ao NovoDia</Text>
      </View>

      <Text style={styles.subtitulo}>Seu app de saúde e bem-estar</Text>

      {botoes.map((btn, i) => (
        <TouchableOpacity key={i} style={styles.botao} onPress={() => router.push(btn.rota)}>
          <Text style={styles.textoBotao}>{btn.titulo}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg || '#f2f2f2', padding: 20, justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  icon: { width: 60, height: 60, borderRadius: 30, marginRight: 12 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: COLORS.primary || '#2e7d32' },
  subtitulo: { fontSize: 16, color: COLORS.text || '#555', textAlign: 'center', marginBottom: 30 },
  botao: { backgroundColor: COLORS.primary || '#2e7d32', padding: 12, borderRadius: 8, marginBottom: 12, alignItems: 'center' },
  textoBotao: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
