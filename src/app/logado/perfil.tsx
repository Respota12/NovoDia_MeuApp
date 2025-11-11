import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../theme/colors';
import TopoButtons from '../../components/TopoButtons';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../../services/firebaseConfig';

export default function PerfilScreen() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [ultimoRelatorio, setUltimoRelatorio] = useState<any>(null);

  // Busca último relatório no Firestore
  useEffect(() => {
    const buscarUltimoRelatorio = async () => {
      try {
        const q = query(
          collection(db, 'relatorios'),
          orderBy('data', 'desc'),
          limit(1)
        );
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          setUltimoRelatorio(snapshot.docs[0].data());
        }
      } catch (error) {
        console.error('Erro ao buscar relatório:', error);
      }
    };

    buscarUltimoRelatorio();
  }, []);

  // Salvar perfil
  const salvarPerfil = () => {
    if (!nome.trim() || !email.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos antes de salvar.');
      return;
    }

    Alert.alert('Perfil atualizado', `Nome: ${nome}\nEmail: ${email}`, [
      {
        text: 'OK',
        onPress: () => router.replace('/logado/relatorio'),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <TopoButtons />
      <Text style={styles.titulo}>Editar Perfil</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Seu nome"
        value={nome}
        onChangeText={setNome}
        autoCapitalize="words"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Seu email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.botao} onPress={salvarPerfil}>
        <Text style={styles.botaoTexto}>Salvar</Text>
      </TouchableOpacity>

      {ultimoRelatorio ? (
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>📅 Último Relatório</Text>
          <Text>💧 Água: {ultimoRelatorio.agua} mL</Text>
          <Text>🏃‍♂️ Atividade: {ultimoRelatorio.atividade}</Text>
          <Text>😴 Sono: {ultimoRelatorio.sono}</Text>
        </View>
      ) : (
        <Text style={styles.semRelatorio}>Nenhum relatório encontrado.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: COLORS.bg,
    flex: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: COLORS.primary,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: COLORS.text,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  botao: {
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  cardTitulo: {
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 16,
  },
  semRelatorio: {
    marginTop: 20,
    textAlign: 'center',
    color: COLORS.text,
  },
});
