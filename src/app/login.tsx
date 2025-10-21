import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useUsuarioStore } from '../store/usuario-store';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { setUsuario } = useUsuarioStore();

  const entrar = async () => {
    const dados = await AsyncStorage.getItem('usuario');
    if (!dados) return Alert.alert('Usuário não encontrado');

    const user = JSON.parse(dados);
    if (user.email !== email || user.senha !== senha)
      return Alert.alert('Email ou senha incorretos');

    setUsuario(user);
    router.replace('/logado/dashboard');
  };

  return (
    <View style={estilo.container}>
      <Text style={estilo.titulo}>Login</Text>
      <TextInput style={estilo.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={estilo.input} placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
      <TouchableOpacity style={estilo.botao} onPress={entrar}>
        <Text style={estilo.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push('/cadastro')}>
        <Text style={estilo.link}>Criar conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  botao: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  link: {
    color: '#007AFF',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
  },
});