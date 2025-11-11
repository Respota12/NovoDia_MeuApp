import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../services/firebaseConfig';
import TopoButtons from '../../components/TopoButtons';
import { COLORS } from '../../theme/colors';

export default function HistoricoScreen() {
  const [relatorios, setRelatorios] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const buscarRelatorios = async () => {
      try {
        const q = query(collection(db, 'relatorios'), orderBy('data', 'desc'));
        const snapshot = await getDocs(q);
        const lista = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setRelatorios(lista);
      } catch (error) {
        console.error('Erro ao buscar relatórios:', error);
      } finally {
        setCarregando(false);
      }
    };

    buscarRelatorios();
  }, []);

  const formatarData = (data: any) => {
    try {
      if (!data) return 'Data não informada';
      // Se vier como Timestamp do Firestore
      if (data.toDate) return data.toDate().toLocaleString();
      // Se vier como string ou número
      return new Date(data).toLocaleString();
    } catch {
      return 'Data inválida';
    }
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.data}>📅 {formatarData(item.data)}</Text>
      <Text>💧 Água: {item.agua || 'Não informado'} mL</Text>
      <Text>🏃‍♂️ Atividade: {item.atividade || 'Não informado'}</Text>
      <Text>😴 Sono: {item.sono || 'Não informado'}</Text>
      <Text>📍 Localização: {item.localizacao || 'Não informado'}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <TopoButtons />
      <Text style={styles.titulo}>Histórico de Relatórios</Text>

      {carregando ? (
        <Text style={styles.mensagem}>Carregando...</Text>
      ) : (
        <FlatList
          data={relatorios}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <Text style={styles.mensagem}>Nenhum relatório encontrado.</Text>
          }
        />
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
  mensagem: {
    fontSize: 16,
    textAlign: 'center',
    color: COLORS.text,
    marginTop: 40,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  data: {
    fontWeight: 'bold',
    marginBottom: 5,
    color: COLORS.primary,
  },
});
