import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import * as Location from 'expo-location';
import { COLORS } from '../../theme/colors';
import TopoButtons from '../../components/TopoButtons';
import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { collection, addDoc, getDoc } from 'firebase/firestore';
import { db } from '../../services/firebaseConfig';

export default function RelatorioScreen() {
  const [localizacao, setLocalizacao] = useState('Carregando...');
  const [ultimoRelatorio, setUltimoRelatorio] = useState<any>(null);

  // Obtém localização atual
  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setLocalizacao('Permissão negada');
          return;
        }
        const pos = await Location.getCurrentPositionAsync({});
        setLocalizacao(
          `Lat: ${pos.coords.latitude.toFixed(4)}, Lon: ${pos.coords.longitude.toFixed(4)}`
        );
      } catch (error) {
        console.error('Erro ao obter localização:', error);
        setLocalizacao('Erro ao obter localização');
      }
    })();
  }, []);

  // Validação com Yup
  const schema = Yup.object().shape({
    agua: Yup.number()
      .typeError('Informe um número válido')
      .required('Informe a quantidade de água')
      .min(100, 'Mínimo 100 mL'),
    atividade: Yup.string().required('Informe a atividade física'),
    sono: Yup.string().required('Descreva a qualidade do sono'),
  });

  // Salvar relatório
  const salvarRelatorio = async (values: any, { resetForm }: any) => {
    try {
      const docRef = await addDoc(collection(db, 'relatorios'), {
        agua: Number(values.agua),
        atividade: values.atividade.trim(),
        sono: values.sono.trim(),
        localizacao,
        data: new Date().toISOString(),
      });

      const docSnap = await getDoc(docRef);
      setUltimoRelatorio(docSnap.data());

      Alert.alert('Sucesso', 'Relatório salvo com sucesso!');
      resetForm();
    } catch (error: any) {
      console.error('Erro ao salvar relatório:', error);
      Alert.alert('Erro ao salvar relatório', error.message || 'Tente novamente.');
    }
  };

  return (
    <View style={styles.container}>
      <TopoButtons />
      <Text style={styles.titulo}>Relatório Diário</Text>
      <Text style={styles.local}>Localização: {localizacao}</Text>

      <Formik
        initialValues={{ agua: '', atividade: '', sono: '' }}
        validationSchema={schema}
        onSubmit={salvarRelatorio}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <View style={styles.card}>
            {/* Água */}
            <View style={styles.item}>
              <FontAwesome5 name="tint" size={20} color={COLORS.primary} />
              <Text style={styles.label}>Água ingerida (mL)</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Ex: 1500"
              keyboardType="numeric"
              onChangeText={handleChange('agua')}
              onBlur={handleBlur('agua')}
              value={values.agua}
            />
            {touched.agua && errors.agua && (
              <Text style={styles.erro}>{errors.agua}</Text>
            )}

            {/* Atividade */}
            <View style={styles.item}>
              <MaterialCommunityIcons name="run" size={20} color={COLORS.primary} />
              <Text style={styles.label}>Atividade física</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Ex: Caminhada 30min"
              onChangeText={handleChange('atividade')}
              onBlur={handleBlur('atividade')}
              value={values.atividade}
            />
            {touched.atividade && errors.atividade && (
              <Text style={styles.erro}>{errors.atividade}</Text>
            )}

            {/* Sono */}
            <View style={styles.item}>
              <MaterialCommunityIcons name="sleep" size={20} color={COLORS.primary} />
              <Text style={styles.label}>Qualidade do sono</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Ex: Dormi 7h, sono leve"
              onChangeText={handleChange('sono')}
              onBlur={handleBlur('sono')}
              value={values.sono}
            />
            {touched.sono && errors.sono && (
              <Text style={styles.erro}>{errors.sono}</Text>
            )}

            {/* Botão */}
            <TouchableOpacity style={styles.botao} onPress={() => handleSubmit()}>
              <Text style={styles.botaoTexto}>Salvar Relatório</Text>
            </TouchableOpacity>
          </View>
        )}
      </Formik>

      {/* Último relatório salvo */}
      {ultimoRelatorio ? (
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Último Relatório</Text>
          <Text>Água: {ultimoRelatorio.agua} mL</Text>
          <Text>Atividade: {ultimoRelatorio.atividade}</Text>
          <Text>Sono: {ultimoRelatorio.sono}</Text>
          <Text>Localização: {ultimoRelatorio.localizacao}</Text>
        </View>
      ) : (
        <Text style={styles.local}>Nenhum relatório salvo ainda.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: COLORS.bg, flex: 1 },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    color: COLORS.primary,
    textAlign: 'center',
  },
  local: {
    fontSize: 14,
    marginBottom: 20,
    color: COLORS.text,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
    elevation: 3,
  },
  cardTitulo: { fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 15 },
  label: { fontSize: 16, color: COLORS.text, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
    backgroundColor: '#f9f9f9',
  },
  erro: { color: 'red', marginTop: 5 },
  botao: {
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
