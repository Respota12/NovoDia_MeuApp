import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useRouter } from 'expo-router';

export default function Perfil() {
  const router = useRouter();
  const [perfil, setPerfil] = useState({ nome: '', email: '' });
  const [foto, setFoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const dados = await AsyncStorage.getItem('usuario');
        const imagem = await AsyncStorage.getItem('fotoPerfil');
        if (!dados) return router.replace('/login');

        const { token, id } = JSON.parse(dados);
        const { data } = await axios.get(`https://seuservidor.com/api/usuarios/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setPerfil({ nome: data.nome, email: data.email });
        if (imagem) setFoto(imagem);
      } catch {
        Alert.alert('Erro ao carregar perfil');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const sair = async () => {
    await AsyncStorage.multiRemove(['usuario', 'fotoPerfil']);
    Alert.alert('Você saiu da conta');
    router.replace('/');
  };

  if (loading) {
    return (
      <View style={estilo.container}>
        <ActivityIndicator size="large" color="#F18F01" />
      </View>
    );
  }

  return (
    <View style={estilo.container}>
      {foto ? (
        <Image source={{ uri: foto }} style={estilo.avatar} />
      ) : (
        <View style={estilo.avatarFundo}>
          <Text style={estilo.avatarLetra}>{perfil.nome[0] || '?'}</Text>
        </View>
      )}

      <Text style={estilo.nome}>{perfil.nome}</Text>
      <Text style={estilo.email}>{perfil.email}</Text>

      <TouchableOpacity style={estilo.botao} onPress={() => router.push('/editarPerfil')}>
        <Text style={estilo.botaoTexto}>Editar Perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[estilo.botao, { marginTop: 10 }]} onPress={sair}>
        <Text style={estilo.botaoTexto}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilo = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F5', padding: 20 },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 20 },
  avatarFundo: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#F18F01', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  avatarLetra: { fontSize: 40, color: '#fff', fontWeight: 'bold' },
  nome: { fontSize: 22, fontWeight: 'bold', color: '#2E86AB', marginBottom: 6 },
  email: { fontSize: 16, color: '#333', marginBottom: 20 },
  botao: { backgroundColor: '#F18F01', padding: 12, borderRadius: 30, paddingHorizontal: 32 },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
