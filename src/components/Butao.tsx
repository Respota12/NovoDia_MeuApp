import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';

type BotaoProps = {
  title: string;
  onPress: () => void;
  filled?: boolean;
};

export default function Botao({ title, onPress, filled = false }: BotaoProps) {
  return (
    <TouchableOpacity
      style={[styles.button, filled ? styles.filled : styles.outlined]}
      onPress={onPress}
    >
      <Text style={[styles.text, filled ? styles.textFilled : styles.textOutlined]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginVertical: 8,
    width: '80%',
    alignItems: 'center',
  },
  filled: {
    backgroundColor: COLORS.primary,
  },
  outlined: {
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  textFilled: {
    color: '#fff',
  },
  textOutlined: {
    color: COLORS.primary,
  },
});
