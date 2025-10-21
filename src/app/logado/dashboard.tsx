import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useUsuarioStore } from '../../store/usuario-store';
import * as Location from 'expo-location';

export default function Dashboard() {
  const router = useRouter();
  const { usuario, setUsuario } = useUsuarioStore();
  const [habitosHoje, setHabitosHoje] = useState([
    { id: '1', nome: 'Beber água' },
    { id: '2', nome: 'Exercício físico' },
    { id: '3', nome: 'Sono regulado' },
  ]);
  const [localizacao, setLocalizacao] = useState<string | null>(null);

  useEffect(() => {
    const verificar = async () => {
      const dados = await AsyncStorage.getItem('usuario');
      if (!dados) {
        Alert.alert('Acesso negado', 'Você precisa estar logado.');
        router.push('/login');
      }
    };
    verificar();
  }, []);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocalizacao('Permissão negada');
        return;
      }

      let pos = await Location.getCurrentPositionAsync({});
      setLocalizacao(
        `Lat: ${pos.coords.latitude.toFixed(4)}, Lon: ${pos.coords.longitude.toFixed(4)}`
      );
    })();
  }, []);

  const sair = async () => {
    await AsyncStorage.removeItem('usuario');
    setUsuario(null);
    Alert.alert('Logout', 'Você saiu da sua conta.');
    router.replace('/login');
  };

  return (
    <View style={estilo.container}>
      {/* Botões no topo */}
      <View style={estilo.topo}>
        <TouchableOpacity
          onPress={() => router.push('/logado/perfil')}
          style={estilo.botao}
        >
          <Text style={estilo.botaoTexto}>Perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={sair}
          style={[estilo.botao, { backgroundColor: 'tomato' }]}
        >
          <Text style={estilo.botaoTexto}>Sair</Text>
        </TouchableOpacity>
      </View>

      {/* Saudação */}
      <Text style={estilo.titulo}>Olá, {usuario?.nome || 'Usuário'}</Text>
      <Text style={estilo.subtitulo}>📍 Localização: {localizacao || 'Carregando...'}</Text>

      {/* Lista de hábitos */}
      <Text style={estilo.subtitulo}>Seus hábitos de hoje:</Text>
      <FlatList
        data={habitosHoje}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={estilo.item}>• {item.nome}</Text>}
      />
    </View>
  );
}

const estilo = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F5F5F5' },
  topo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  botao: { backgroundColor: '#007AFF', padding: 10, borderRadius: 8 },
  botaoTexto: { color: '#fff', fontWeight: 'bold' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitulo: { fontSize: 16, marginBottom: 10 },
  item: { fontSize: 16, marginBottom: 8 },
});
