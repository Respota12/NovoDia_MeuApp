import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import * as Location from 'expo-location';
import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../../services/firebaseConfig';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import { COLORS } from '../../theme/colors';

type Relatorio = {
  id: string;
  uid: string;
  agua: number;
  atividade: string;
  sono: string;
  localizacao: string;
  data: Timestamp;
};

export default function RelatorioScreen() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [localizacao, setLocalizacao] = useState('Carregando...');
  const [ultimoRelatorio, setUltimoRelatorio] = useState<Relatorio | null>(null);
  const [relatorios, setRelatorios] = useState<Relatorio[]>([]);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      Alert.alert('Acesso negado', 'Você precisa estar logado.');
      router.replace('/login');
      return;
    }

    carregarRelatorios(user.uid);
    obterLocalizacao();
  }, [loading, user]);

  const obterLocalizacao = async () => {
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
  };

  const schema = Yup.object().shape({
    agua: Yup.number()
      .typeError('Digite um número válido')
      .required('Informe a quantidade de água')
      .min(100, 'Mínimo 100 mL'),
    atividade: Yup.string().required('Informe a atividade física'),
    sono: Yup.string().required('Descreva a qualidade do sono'),
  });

  const salvarRelatorio = async (
    values: { agua: string; atividade: string; sono: string },
    helpers: any
  ) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'relatorios'), {
        uid: user.uid,
        agua: Number(values.agua),
        atividade: values.atividade.trim(),
        sono: values.sono.trim(),
        localizacao,
        data: Timestamp.now(),
      });

      Alert.alert('Sucesso', 'Relatório salvo com sucesso!');
      helpers.resetForm();
      carregarRelatorios(user.uid);
    } catch (error: any) {
      console.error('Erro ao salvar relatório:', error);
      Alert.alert('Erro ao salvar relatório', error?.message || 'Tente novamente.');
    }
  };

  const carregarRelatorios = async (userId: string) => {
    try {
      const relatoriosRef = collection(db, 'relatorios');
      const q = query(
        relatoriosRef,
        where('uid', '==', userId),
        orderBy('data', 'desc'),
        limit(5) // últimos 5
      );
      const snap = await getDocs(q);
      const lista: Relatorio[] = snap.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Relatorio, 'id'>),
      }));
      setRelatorios(lista);
      setUltimoRelatorio(lista[0] ?? null);
    } catch (error) {
      console.error('Erro ao carregar relatórios:', error);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.titulo}>Relatório Diário</Text>
      <Text style={styles.local}>Localização: {localizacao}</Text>

      <Formik
        initialValues={{ agua: '', atividade: '', sono: '' }}
        validationSchema={schema}
        onSubmit={salvarRelatorio}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <View style={styles.card}>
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
            {touched.agua && errors.agua && <Text style={styles.erro}>{errors.agua}</Text>}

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
            {touched.sono && errors.sono && <Text style={styles.erro}>{errors.sono}</Text>}

            <TouchableOpacity style={styles.botao} onPress={() => handleSubmit()}>
              <Text style={styles.botaoTexto}>Salvar Relatório</Text>
            </TouchableOpacity>
          </View>
        )}
      </Formik>

      {ultimoRelatorio ? (
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Último Relatório</Text>
          <Text>Água: {ultimoRelatorio.agua} mL</Text>
          <Text>Atividade: {ultimoRelatorio.atividade}</Text>
          <Text>Sono: {ultimoRelatorio.sono}</Text>
          <Text>Localização: {ultimoRelatorio.localizacao}</Text>
          <Text>
            Data: {ultimoRelatorio.data ? ultimoRelatorio.data.toDate().toLocaleString() : '—'}
          </Text>
        </View>
      ) : (
        <Text style={styles.local}>Nenhum relatório salvo ainda.</Text>
      )}

      {relatorios.length > 1 && (
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Histórico (últimos 5)</Text>
          {relatorios.slice(1).map((r) => (
            <View key={r.id} style={{ marginBottom: 12 }}>
              <Text>Água: {r.agua} mL</Text>
              <Text>Atividade: {r.atividade}</Text>
              <Text>Sono: {r.sono}</Text>
              <Text>Localização: {r.localizacao}</Text>
              <Text>Data: {r.data.toDate().toLocaleString()}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bg,
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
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
  cardTitulo: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 15,
  },
  label: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
    backgroundColor: '#f9f9f9',
  },
  erro: {
    color: 'red',
    marginTop: 5,
  },
  botao: {
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
