import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { COLORS } from '../theme/colors';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/firebaseConfig';
import { doc, setDoc } from 'firebase/firestore';

export default function HabitosScreen() {
  const { user } = useAuth();
  const [agua, setAgua] = useState(false);
  const [caminhada, setCaminhada] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSalvar = async () => {
    if (!user) {
      Alert.alert("Erro", "Você precisa estar logado para salvar hábitos.");
      return;
    }

    try {
      setLoading(true);
      const ref = doc(db, "habitos", user.uid);
      await setDoc(ref, {
        nome: user.displayName || user.email,
        habitos: {
          beberAgua: agua,
          caminhada30min: caminhada,
        },
      }, { merge: true });

      Alert.alert("Sucesso", "Hábitos salvos com sucesso!");
    } catch (error: any) {
      console.log("Erro ao salvar hábitos:", error);
      Alert.alert("Erro", error.message || "Não foi possível salvar os hábitos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seus Hábitos</Text>

      <View style={styles.item}>
        <Text>Beber água</Text>
        <Switch value={agua} onValueChange={setAgua} />
      </View>

      <View style={styles.item}>
        <Text>Caminhar 30min</Text>
        <Switch value={caminhada} onValueChange={setCaminhada} />
      </View>

      {loading ? (
        <ActivityIndicator color={COLORS.primary} />
      ) : (
        <TouchableOpacity style={styles.botao} onPress={handleSalvar}>
          <Text style={styles.botaoTexto}>Salvar Hábitos</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: COLORS.bg, flex: 1 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: "center" },
  item: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  botao: { backgroundColor: COLORS.primary, padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
