import React, { useEffect } from 'react';
import { Tabs, useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';

export default function LogadoLayout() {
  const { user, loading } = useAuth() || {};
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login'); 
    }
  }, [user, loading]);

  if (!user) return null; // evita renderizar Tabs antes do usuário carregar

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: { backgroundColor: '#fff' },
      }}
    >
      <Tabs.Screen name="dashboard" options={{ title: 'Painel' }} />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil' }} />
      <Tabs.Screen name="habitos" options={{ title: 'Hábitos' }} />
      <Tabs.Screen name="historico" options={{ title: 'Histórico' }} />
      <Tabs.Screen name="relatorio" options={{ title: 'Relatório' }} />
      <Tabs.Screen name="editarPerfil" options={{ title: 'Editar' }} />
    </Tabs>
  );
}