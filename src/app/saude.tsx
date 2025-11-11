// src/app/saude.tsx

import React from 'react';
import { View, Text, Image, StyleSheet, Button } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../theme/colors';

export default function Saude() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../assets/saude.jpg')} style={styles.icon} />
        <Text style={styles.titulo}>Saúde e Bem-Estar</Text>
      </View>

      <Text style={styles.subtitulo}>
        Comece seu dia com energia e equilíbrio
      </Text>

      <View style={styles.cards}>
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>💧 Hidratação</Text>
          <Text style={styles.cardTexto}>
            Beba pelo menos 2 litros de água por dia.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitulo}>🏃‍♂️ Exercício</Text>
          <Text style={styles.cardTexto}>
            Pratique 30 minutos de atividade física diariamente.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitulo}>😴 Sono</Text>
          <Text style={styles.cardTexto}>
            Durma entre 7 e 8 horas para recuperar energia.
          </Text>
        </View>
      </View>

      <View style={styles.botao}>
        <Button
          title="Voltar para início"
          onPress={() => router.push('/')}
          color={COLORS.primary || '#2e7d32'}
        />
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
    marginBottom: 20,
    justifyContent: 'center',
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
  cards: {
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  cardTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
    color: COLORS.primary || '#2e7d32',
  },
  cardTexto: {
    fontSize: 14,
    color: COLORS.text || '#555',
  },
  botao: {
    alignSelf: 'center',
    width: '70%',
  },
});
