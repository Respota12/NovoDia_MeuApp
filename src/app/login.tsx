import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useUsuarioStore } from '../store/usuario-store';
import { COLORS } from '../theme/colors';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { setUsuario } = useUsuarioStore();

  const entrar = async () => {
    if (!email.trim() || !senha.trim()) {
      return Alert.alert('Erro', 'Preencha todos os campos.');
    }

    try {
      const dados = await AsyncStorage.getItem('usuario');
      if (!dados) {
        return Alert.alert('Usuário não encontrado', 'Crie uma conta primeiro.');
      }

      const user = JSON.parse(dados);
      if (user.email !== email.trim() || user.senha !== senha.trim()) {
        return Alert.alert('Erro', 'Email ou senha incorretos.');
      }

      setUsuario(user);
      Alert.alert('Sucesso', 'Login realizado com sucesso!');
      router.replace('/logado/dashboard');
    } catch (error) {
      console.error('Erro ao realizar login:', error);
      Alert.alert('Erro', 'Não foi possível realizar login. Tente novamente.');
    }
  };

  return (
    <View style={estilo.container}>
      <Text style={estilo.titulo}>Login</Text>

      <TextInput
        style={estilo.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={estilo.input}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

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
    backgroundColor: COLORS.bg || '#F5F5F5',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: COLORS.primary || '#333',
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
    backgroundColor: COLORS.primary || '#007AFF',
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
    color: COLORS.primary || '#007AFF',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
  },
});
