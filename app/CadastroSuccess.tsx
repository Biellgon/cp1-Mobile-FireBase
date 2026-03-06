import { useRouter, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CadastroSuccess() {
  const router = useRouter();
  const { email: rawEmail } = useLocalSearchParams();
  const email = Array.isArray(rawEmail) ? rawEmail[0] : rawEmail;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro realizado com sucesso!</Text>
      <Text style={styles.message}>Conta criada com o e-mail:</Text>
      <Text style={styles.email}>{email ?? '---'}</Text>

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
    marginBottom: 8,
  },
  email: {
    color: '#00B37E',
    fontSize: 18,
    marginBottom: 24,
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
