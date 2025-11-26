import React from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { COLORS } from '../../theme/colors';
import TopoButtons from '../../components/TopoButtons';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface PerfilForm {
  nome: string;
  email: string;
  senha: string;
}

const schema = Yup.object().shape({
  nome: Yup.string().required('Informe seu nome'),
  email: Yup.string().email('Email inválido').required('Informe seu email'),
  senha: Yup.string().min(6, 'Mínimo 6 caracteres').required('Informe sua senha'),
});

const initialValues: PerfilForm = { nome: '', email: '', senha: '' };

export default function EditarPerfilScreen() {
  const handleSubmit = async (values: PerfilForm) => {
    try {
      await AsyncStorage.setItem('usuario', JSON.stringify(values));
      Alert.alert('Sucesso', 'Dados salvos com sucesso!');
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível salvar os dados.');
    }
  };

  return (
    <View style={styles.container}>
      <TopoButtons />
      <Text style={styles.titulo}>Editar Perfil</Text>

      <Formik initialValues={initialValues} validationSchema={schema} onSubmit={handleSubmit}>
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <View>
            <TextInput
              placeholder="Nome"
              style={styles.input}
              onChangeText={handleChange('nome')}
              onBlur={handleBlur('nome')}
              value={values.nome}
            />
            {touched.nome && errors.nome && <Text style={styles.erro}>{errors.nome}</Text>}

            <TextInput
              placeholder="Email"
              style={styles.input}
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              value={values.email}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {touched.email && errors.email && <Text style={styles.erro}>{errors.email}</Text>}

            <TextInput
              placeholder="Senha"
              style={styles.input}
              onChangeText={handleChange('senha')}
              onBlur={handleBlur('senha')}
              value={values.senha}
              secureTextEntry
            />
            {touched.senha && errors.senha && <Text style={styles.erro}>{errors.senha}</Text>}

            <TouchableOpacity style={styles.botao} onPress={() => handleSubmit()}>
              <Text style={styles.botaoTexto}>Salvar</Text>
            </TouchableOpacity>
          </View>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.bg },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: COLORS.primary, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: COLORS.primary, borderRadius: 8, padding: 10, marginBottom: 10, backgroundColor: '#fff' },
  erro: { color: 'red', marginBottom: 10 },
  botao: { backgroundColor: COLORS.primary, padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  botaoTexto: { color: '#fff', fontWeight: 'bold' },
});
