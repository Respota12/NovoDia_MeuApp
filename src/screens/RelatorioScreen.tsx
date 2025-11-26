import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import { listarUsuarios, Usuario } from '../services/firestoreService';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'expo-router';
import { COLORS } from '../theme/colors';

export default function RelatorioScreen() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      Alert.alert("Acesso negado", "Você precisa estar logado.");
      router.replace('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const data = await listarUsuarios();
        setUsuarios(data);
      } catch (error: any) {
        Alert.alert("Erro", error.message || "Não foi possível carregar os usuários.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [authLoading, user]);

  if (loading || authLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Carregando usuários...</Text>
      </View>
    );
  }

  if (!user) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Relatório de Usuários</Text>
      {usuarios.length === 0 ? (
        <Text style={styles.empty}>Nenhum usuário encontrado.</Text>
      ) : (
        <FlatList
          data={usuarios}
          keyExtractor={(item) => item.id!}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.name}>{item.nome}</Text>
              {item.idade && <Text style={styles.detail}>Idade: {item.idade}</Text>}
              {item.habitos && (
                <View>
                  <Text style={styles.detail}>Beber água: {item.habitos.beberAgua ? "Sim" : "Não"}</Text>
                  <Text style={styles.detail}>Caminhada 30min: {item.habitos.caminhada30min ? "Sim" : "Não"}</Text>
                </View>
              )}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.bg },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: COLORS.primary },
  empty: { textAlign: "center", marginTop: 20, fontSize: 16, color: COLORS.text },
  item: { marginBottom: 15, padding: 10, backgroundColor: "#fff", borderRadius: 8 },
  name: { fontSize: 18, fontWeight: "bold", color: COLORS.primary },
  detail: { fontSize: 14, color: COLORS.text },
  loadingText: { marginTop: 10, textAlign: "center", color: COLORS.text },
});
