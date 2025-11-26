import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const { width } = Dimensions.get('window');

// Tipagem das rotas válidas
type RotasValidas = '/boasvindas' | '/saude' | '/login' | '/cadastro';

const rotas: { label: string; icon: string; path: RotasValidas }[] = [
  { label: 'Boas-vindas', icon: 'smile', path: '/boasvindas' },
  { label: 'Saúde', icon: 'heartbeat', path: '/saude' },
  { label: 'Login', icon: 'sign-in-alt', path: '/login' },
  { label: 'Cadastro', icon: 'user-plus', path: '/cadastro' },
];

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Banner com imagem */}
      <ImageBackground
        source={require('../assets/saude.jpg')} // ⚠️ Confirme se esse arquivo existe
        style={styles.banner}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <Text style={styles.titulo}>Novo Dia</Text>
          <Text style={styles.subtitulo}>Seu app de saúde e bem-estar</Text>
        </View>
      </ImageBackground>

      {/* Botões de navegação */}
      <View style={styles.botoes}>
        {rotas.map(({ label, icon, path }) => (
          <TouchableOpacity key={path} style={styles.botao} onPress={() => router.push(path)}>
            <FontAwesome5 name={icon as any} size={18} color="#fff" />
            <Text style={styles.botaoTexto}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg || '#f2f2f2' },
  banner: { width, height: 450, justifyContent: 'center', alignItems: 'center' },
  overlay: { backgroundColor: 'rgba(255,255,255,0.7)', padding: 20, borderRadius: 12, alignItems: 'center' },
  titulo: { fontSize: 28, fontWeight: 'bold', color: COLORS.primary || '#2e7d32' },
  subtitulo: { fontSize: 16, color: COLORS.text || '#333', marginTop: 8, textAlign: 'center' },
  botoes: { marginTop: 30, alignItems: 'center' },
  botao: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary || '#2e7d32',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 16,
  },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16, marginLeft: 10 },
});
