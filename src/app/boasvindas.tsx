// src/app/boasvindas.tsx

import React from 'react';
import { View, Text, Image, StyleSheet, Button } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../theme/colors';

export default function BoasVindas() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../assets/saude.jpg')} style={styles.icon} />
        <Text style={styles.titulo}>Bem-vindo ao NovoDia</Text>
      </View>

      <Text style={styles.subtitulo}>Seu app de saúde e bem-estar</Text>

      <View style={styles.botoes}>
        <View style={styles.botao}>
          <Button
            title="Voltar para início"
            onPress={() => router.push('/')}
            color={COLORS.primary || '#2e7d32'}
          />
        </View>

        <View style={styles.botao}>
          <Button
            title="Login"
            onPress={() => router.push('/login')}
            color={COLORS.primary || '#2e7d32'}
          />
        </View>

        <View style={styles.botao}>
          <Button
            title="Cadastro"
            onPress={() => router.push('/cadastro')}
            color={COLORS.primary || '#2e7d32'}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg || '#f2f2f2',
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  icon: {
    width: 60,
    height: 60,
    resizeMode: 'cover',
    borderRadius: 30,
    marginRight: 12,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary || '#2e7d32',
  },
  subtitulo: {
    fontSize: 16,
    color: COLORS.text || '#555',
    textAlign: 'center',
    marginBottom: 30,
  },
  botoes: {
    alignItems: 'center',
  },
  botao: {
    width: '70%',
    marginBottom: 12,
  },
});
