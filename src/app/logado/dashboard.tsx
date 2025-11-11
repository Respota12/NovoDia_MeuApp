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
import { COLORS } from '../../theme/colors';
import TopoButtons from '../../components/TopoButtons';

export default function Dashboard() {
  const router = useRouter();
  const { usuario, setUsuario } = useUsuarioStore();

  const [habitosHoje, setHabitosHoje] = useState([
    { id: '1', nome: 'Beber água' },
    { id: '2', nome: 'Exercício físico' },
    { id: '3', nome: 'Sono regulado' },
  ]);

  const [localizacao, setLocalizacao] = useState<string | null>(null);

  // Verifica se o usuário está logado
  useEffect(() => {
    const verificar = async () => {
      try {
        const dados = await AsyncStorage.getItem('usuario');
        if (!dados) {
          Alert.alert('Acesso negado', 'Você precisa estar logado.');
          router.replace('/login');
        } else {
          const usuarioSalvo = JSON.parse(dados);
          setUsuario(usuarioSalvo);
        }
      } catch (error) {
        console.error('Erro ao verificar login:', error);
      }
    };
    verificar();
  }, []);

  // Obtém localização atual
  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setLocalizacao('Permissão negada');
          return;
        }
        let pos = await Location.getCurrentPositionAsync({});
        setLocalizacao(
          `Lat: ${pos.coords.latitude.toFixed(4)}, Lon: ${pos.coords.longitude.toFixed(4)}`
        );
      } catch (error) {
        console.error('Erro ao obter localização:', error);
        setLocalizacao('Erro ao obter localização');
      }
    })();
  }, []);

  // Logout
  const sair = async () => {
    await AsyncStorage.removeItem('usuario');
    setUsuario(null);
    Alert.alert('Logout', 'Você saiu da sua conta.');
    router.replace('/login');
  };

  return (
    <View style={estilo.container}>
      <TopoButtons />

      <Text style={estilo.titulo}>Olá, {usuario?.nome || 'Usuário'}</Text>
      <Text style={estilo.subtitulo}>
        📍 Localização: {localizacao || 'Carregando...'}
      </Text>

      <Text style={estilo.subtitulo}>Seus hábitos de hoje:</Text>
      <FlatList
        data={habitosHoje}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={estilo.item}>• {item.nome}</Text>}
        ListEmptyComponent={<Text style={estilo.item}>Nenhum hábito registrado.</Text>}
      />

      <View style={estilo.links}>
        <TouchableOpacity onPress={() => router.push('/logado/perfil')}>
          <Text style={estilo.link}>👤 Ir para Perfil</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/logado/historico')}>
          <Text style={estilo.link}>📅 Ver Histórico</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/logado/relatorio')}>
          <Text style={estilo.link}>📊 Relatórios Diários</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={sair}>
          <Text style={[estilo.link, { color: 'red' }]}>🚪 Sair</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const estilo = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.bg },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: COLORS.primary },
  subtitulo: { fontSize: 16, marginBottom: 10, color: COLORS.text },
  item: { fontSize: 16, marginBottom: 8, color: COLORS.text },
  links: { marginTop: 20 },
  link: { fontSize: 16, marginVertical: 8, color: COLORS.primary },
});
