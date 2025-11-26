import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { updateUserProfile } from '../../services/authService';
import { COLORS } from '../../theme/colors';

export default function PerfilScreen() {
  const { user } = useAuth();
  const [nome, setNome] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [senha, setSenha] = useState('');

  const handleUpdate = async () => {
    if (!user) return;
    try {
      await updateUserProfile(user, { nome, email, senha });
      Alert.alert("Sucesso", "Perfil atualizado com sucesso!");
    } catch (error: any) {
      Alert.alert("Erro", error.message || "Não foi possível atualizar o perfil.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>

      <TextInput style={styles.input} placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Nova senha" value={senha} onChangeText={setSenha} secureTextEntry />

      <Button title="Atualizar Perfil" onPress={handleUpdate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.bg },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: COLORS.primary },
  input: {
    borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 15, backgroundColor: "#fff",
  },
});
