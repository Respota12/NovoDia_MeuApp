import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useRouter } from 'expo-router';

export default function Perfil() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [foto, setFoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregarPerfil = async () => {
      try {
        const dados = await AsyncStorage.getItem('usuario');
        const imagem = await AsyncStorage.getItem('fotoPerfil');

        if (!dados) {
          Alert.alert('Acesso negado');
          router.replace('/login');
          return;
        }

        const user = JSON.parse(dados);
        const token = user.token;
        const id = user.id;

        const response = await axios.get(`https://seuservidor.com/api/usuarios/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setNome(response.data.nome);
        setEmail(response.data.email);
        if (imagem) setFoto(imagem);
      } catch (error) {
        console.error(error);
        Alert.alert('Erro ao carregar perfil');
      } finally {
        setLoading(false);
      }
    };

    carregarPerfil();
  }, []);

  const sair = async () => {
    await AsyncStorage.removeItem('usuario');
    await AsyncStorage.removeItem('fotoPerfil');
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
          <Text style={estilo.avatarLetra}>{nome[0] || '?'}</Text>
        </View>
      )}

      <Text style={estilo.nome}>{nome}</Text>
      <Text style={estilo.email}>{email}</Text>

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
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  avatarFundo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F18F01',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarLetra: {
    fontSize: 40,
    color: '#fff',
    fontWeight: 'bold',
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E86AB',
    marginBottom: 6,
  },
  email: {
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
  },
  botao: {
    backgroundColor: '#F18F01',
    padding: 12,
    borderRadius: 30,
    paddingHorizontal: 32,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
