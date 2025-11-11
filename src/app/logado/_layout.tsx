import React from 'react';
import { Tabs } from 'expo-router/tabs';
import { COLORS } from '../../theme/colors';
import { Feather } from '@expo/vector-icons';

export default function Layout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Feather.glyphMap;

          switch (route.name) {
            case 'habitos':
              iconName = 'check-square';
              break;
            case 'relatorio':
              iconName = 'bar-chart-2';
              break;
            case 'dashboard':
              iconName = 'activity';
              break;
            default:
              iconName = 'circle';
          }

          return <Feather name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.text,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 0.5,
          borderTopColor: '#ccc',
        },
        headerShown: false,
      })}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Início',
        }}
      />
      <Tabs.Screen
        name="habitos"
        options={{
          title: 'Hábitos',
        }}
      />
      <Tabs.Screen
        name="relatorio"
        options={{
          title: 'Relatórios',
        }}
      />
    </Tabs>
  );
}
