import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

export default function Cadastro() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [foto, setFoto] = useState<string | null>(null);
  const [status, requestPermission] = ImagePicker.useCameraPermissions();

  const abrirCamera = async () => {
    if (!status?.granted) {
      const resposta = await requestPermission();
      if (!resposta.granted) return;
    }

    const resultado = await ImagePicker.launchCameraAsync({
      base64: true,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.3,
    });

    if (!resultado.canceled) {
      const base64 = resultado.assets[0].base64;
      setFoto('data:image/jpg;base64,' + base64);
    }
  };

  const salvar = async () => {
    if (!nome || !email || !senha) return Alert.alert('Preencha todos os campos');
    const usuario = { nome, email, senha };
    await AsyncStorage.setItem('usuario', JSON.stringify(usuario));
    if (foto) await AsyncStorage.setItem('fotoPerfil', foto);
    Alert.alert('Cadastro realizado');
    router.replace('/login');
  };

  return (
    <View style={estilo.container}>
      <Text style={estilo.titulo}>Cadastro</Text>
      <TextInput style={estilo.input} placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput style={estilo.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={estilo.input} placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
      <Button title="Tirar Foto" onPress={abrirCamera} />
      {foto && <Image source={{ uri: foto }} style={estilo.foto} />}
      <Button title="Salvar" onPress={salvar} />
    </View>
  );
}

const estilo = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 12 },
  foto: { width: 200, height: 200, borderRadius: 100, alignSelf: 'center', marginVertical: 20 },
});
