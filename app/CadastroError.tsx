import { useRouter, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CadastroError() {
  const router = useRouter();
  const { message: rawMessage } = useLocalSearchParams();
  const message = Array.isArray(rawMessage) ? rawMessage[0] : rawMessage;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Erro ao criar conta</Text>
      <Text style={styles.message}>{message ?? 'Ocorreu um erro desconhecido.'}</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/') }>
        <Text style={styles.buttonText}>Voltar ao login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 24,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#00B37E',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
