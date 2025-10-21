import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function Perfil() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [foto, setFoto] = useState<string | null>(null);

  useEffect(() => {
    const carregar = async () => {
      const dados = await AsyncStorage.getItem('usuario');
      const imagem = await AsyncStorage.getItem('fotoPerfil');
      if (!dados) {
        Alert.alert('Acesso negado');
        router.replace('/login');
        return;
      }
      const user = JSON.parse(dados);
      setNome(user.nome);
      setEmail(user.email);
      if (imagem) setFoto(imagem);
    };
    carregar();
  }, []);

  const sair = async () => {
    await AsyncStorage.removeItem('usuario');
    await AsyncStorage.removeItem('fotoPerfil');
    Alert.alert('Você saiu da conta');
    router.replace('/');
  };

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

      <TouchableOpacity style={estilo.botao} onPress={sair}>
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
