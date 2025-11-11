import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const { width } = Dimensions.get('window');

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Banner com a imagem */}
      <ImageBackground
        source={require('../assets/saude.jpg')}
        style={styles.banner}
        resizeMode="cover" // pode trocar para "contain" se quiser manter proporção sem cortes
      >
        <View style={styles.overlay}>
          <Text style={styles.titulo}>Novo Dia</Text>
          <Text style={styles.subtitulo}>Seu app de saúde e bem-estar</Text>
        </View>
      </ImageBackground>

      {/* Botões abaixo do banner */}
      <View style={styles.botoes}>
        <TouchableOpacity style={styles.botao} onPress={() => router.push('/boasvindas')}>
          <FontAwesome5 name="smile" size={18} color="#fff" />
          <Text style={styles.botaoTexto}>Boas-vindas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => router.push('/saude')}>
          <FontAwesome5 name="heartbeat" size={18} color="#fff" />
          <Text style={styles.botaoTexto}>Saúde</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => router.push('/login')}>
          <FontAwesome5 name="sign-in-alt" size={18} color="#fff" />
          <Text style={styles.botaoTexto}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => router.push('/cadastro')}>
          <FontAwesome5 name="user-plus" size={18} color="#fff" />
          <Text style={styles.botaoTexto}>Cadastro</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg || '#f2f2f2',
  },
  banner: {
    width: width,
    height: 450, // altura fixa do banner
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary || '#2e7d32',
  },
  subtitulo: {
    fontSize: 16,
    color: COLORS.text || '#333',
    marginTop: 8,
    textAlign: 'center',
  },
  botoes: {
    marginTop: 30,
    alignItems: 'center',
  },
  botao: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary || '#2e7d32',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 16,
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 10,
  },
});
