import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert, Switch, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../theme/colors';
import TopoButtons from '../../components/TopoButtons';
import { useAuth } from '../../contexts/AuthContext';
import { db } from '../../services/firebaseConfig';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export default function HabitosScreen() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [nome, setNome] = useState('');
  const [agua, setAgua] = useState(false);
  const [exercicio, setExercicio] = useState(false);
  const [sono, setSono] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      Alert.alert('Acesso negado', 'Você precisa estar logado.');
      router.replace('/login');
      return;
    }
    setNome(user.email || 'Usuário');
    carregarHabitos(user.uid);
  }, [loading, user]);

  const carregarHabitos = async (uid: string) => {
    try {
      const ref = doc(db, 'habitos', uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const dados = snap.data() as any;
        setAgua(!!dados.agua);
        setExercicio(!!dados.exercicio);
        setSono(!!dados.sono);
      }
    } catch (e) {
      console.error('Erro ao carregar hábitos:', e);
    }
  };

  const atualizarHabito = async (campo: 'agua' | 'exercicio' | 'sono', valor: boolean) => {
    if (!user) return;
    try {
      const ref = doc(db, 'habitos', user.uid);
      await setDoc(ref, { [campo]: valor }, { merge: true });
    } catch (e) {
      console.error('Erro ao salvar hábito:', e);
      Alert.alert('Erro', 'Não foi possível salvar o hábito.');
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
        <ActivityIndicator color={COLORS.primary} />
        <Text style={{ marginTop: 8, color: COLORS.text }}>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TopoButtons />
      <Text style={styles.boasVindas}>Olá, {nome}! </Text>
      <Text style={styles.subtitulo}>Como estão seus hábitos hoje?</Text>

      <ScrollView contentContainerStyle={styles.cards}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>💧 Hidratação</Text>
          <Switch
            value={agua}
            onValueChange={(val) => {
              setAgua(val);
              atualizarHabito('agua', val);
            }}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🏃‍♂️ Atividade Física</Text>
          <Switch
            value={exercicio}
            onValueChange={(val) => {
              setExercicio(val);
              atualizarHabito('exercicio', val);
            }}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>😴 Qualidade do Sono</Text>
          <Switch
            value={sono}
            onValueChange={(val) => {
              setSono(val);
              atualizarHabito('sono', val);
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.bg },
  boasVindas: { fontSize: 20, fontWeight: 'bold', marginBottom: 8, color: COLORS.primary },
  subtitulo: { fontSize: 16, marginBottom: 20, color: COLORS.text },
  cards: { paddingBottom: 40 },
  card: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 3,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
});
