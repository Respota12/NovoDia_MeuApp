import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import { db } from '../../services/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import { COLORS } from '../../theme/colors';

export default function Historico() {
  const { user } = useAuth();
  const [habitos, setHabitos] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHabitos = async () => {
      if (!user) return;
      try {
        const ref = doc(db, "habitos", user.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setHabitos(snap.data().habitos);
        } else {
          setHabitos(null);
        }
      } catch (error: any) {
        Alert.alert("Erro", error.message || "Não foi possível carregar hábitos.");
      } finally {
        setLoading(false);
      }
    };
    fetchHabitos();
  }, [user]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text>Carregando histórico...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico de Hábitos</Text>
      {habitos ? (
        <FlatList
          data={Object.entries(habitos)}
          keyExtractor={([key]) => key}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.detail}>{item[0]}: {item[1] ? "Sim" : "Não"}</Text>
            </View>
          )}
        />
      ) : (
        <Text style={styles.empty}>Nenhum hábito registrado.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.bg },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: COLORS.primary },
  item: { marginBottom: 10, padding: 10, backgroundColor: "#fff", borderRadius: 8 },
  detail: { fontSize: 14, color: COLORS.text },
  empty: { textAlign: "center", marginTop: 20, fontSize: 16, color: COLORS.text },
});
