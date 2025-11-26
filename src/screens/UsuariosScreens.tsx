import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, ActivityIndicator, TouchableOpacity } from 'react-native';
import { salvarUsuario } from '../services/firestoreService';
import { useAuth } from '../contexts/AuthContext';
import { COLORS } from '../theme/colors';

type UsuarioLocal = {
  nome: string;
  idade: number;
  uid?: string;
};

export default function UsuariosScreen() {
  const { user } = useAuth();
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSalvar = async () => {
    if (!nome || !idade) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    const idadeNum = Number(idade);
    if (isNaN(idadeNum) || idadeNum <= 0) {
      Alert.alert("Erro", "Informe uma idade válida.");
      return;
    }

    try {
      setLoading(true);
      const dados: UsuarioLocal = { nome, idade: idadeNum };
      if (user) dados.uid = user.uid;

      const id = await salvarUsuario(dados);
      Alert.alert("Sucesso", `Usuário cadastrado com ID: ${id}`);
      setNome('');
      setIdade('');
    } catch (error: any) {
      console.log("Erro ao salvar usuário:", error);
      Alert.alert("Erro", error.message || "Não foi possível salvar o usuário.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Usuário</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Idade"
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
      />

      {loading ? (
        <ActivityIndicator color={COLORS.primary} />
      ) : (
        <TouchableOpacity style={styles.botao} onPress={handleSalvar}>
          <Text style={styles.botaoTexto}>Salvar Usuário</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f5f5f5" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: COLORS.primary },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 15, backgroundColor: "#fff" },
  botao: { backgroundColor: COLORS.primary, padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
