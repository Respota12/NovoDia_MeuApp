import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Switch,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { COLORS } from '../../theme/colors';
import TopoButtons from '../../components/TopoButtons';

export default function HabitosScreen() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [agua, setAgua] = useState(false);
  const [exercicio, setExercicio] = useState(false);
  const [sono, setSono] = useState(false);

  // Verifica login e carrega hábitos salvos
  useEffect(() => {
    const verificarLogin = async () => {
      try {
        const dados = await AsyncStorage.getItem('usuario');
        if (!dados) {
          Alert.alert('Acesso negado', 'Você precisa estar logado.');
          router.replace('/login');
        } else {
          const usuario = JSON.parse(dados);
          setNome(usuario.nome);
        }
      } catch (error) {
        console.error('Erro ao verificar login:', error);
      }
    };

    const carregarHabitos = async () => {
      try {
        const aguaSalvo = await AsyncStorage.getItem('habito_agua');
        const exercicioSalvo = await AsyncStorage.getItem('habito_exercicio');
        const sonoSalvo = await AsyncStorage.getItem('habito_sono');

        if (aguaSalvo !== null) setAgua(aguaSalvo === 'true');
        if (exercicioSalvo !== null) setExercicio(exercicioSalvo === 'true');
        if (sonoSalvo !== null) setSono(sonoSalvo === 'true');
      } catch (error) {
        console.error('Erro ao carregar hábitos:', error);
      }
    };

    verificarLogin();
    carregarHabitos();
  }, []);

  // Atualiza hábito no AsyncStorage
  const atualizarHabito = async (chave: string, valor: boolean) => {
    try {
      await AsyncStorage.setItem(chave, valor.toString());
      Alert.alert('Hábito atualizado', `${chave.replace('habito_', '')}: ${valor ? 'Sim' : 'Não'}`);
    } catch (error) {
      console.error('Erro ao salvar hábito:', error);
    }
  };

  return (
    <View style={styles.container}>
      <TopoButtons />

      <Text style={styles.boasVindas}>Olá, {nome || 'Usuário'}! </Text>
      <Text style={styles.subtitulo}>Como estão seus hábitos hoje?</Text>

      <ScrollView contentContainerStyle={styles.cards}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>💧 Hidratação</Text>
          <Text style={styles.cardText}>Você bebeu água suficiente?</Text>
          <Switch
            value={agua}
            onValueChange={(val) => {
              setAgua(val);
              atualizarHabito('habito_agua', val);
            }}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🏃‍♂️ Atividade Física</Text>
          <Text style={styles.cardText}>Fez algum exercício hoje?</Text>
          <Switch
            value={exercicio}
            onValueChange={(val) => {
              setExercicio(val);
              atualizarHabito('habito_exercicio', val);
            }}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>😴 Qualidade do Sono</Text>
          <Text style={styles.cardText}>Dormiu bem esta noite?</Text>
          <Switch
            value={sono}
            onValueChange={(val) => {
              setSono(val);
              atualizarHabito('habito_sono', val);
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.bg },
  boasVindas: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: COLORS.primary,
  },
  subtitulo: { fontSize: 16, marginBottom: 20, color: COLORS.text },
  cards: { paddingBottom: 40 },
  card: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  cardText: { fontSize: 14, color: COLORS.text, marginBottom: 8 },
});
