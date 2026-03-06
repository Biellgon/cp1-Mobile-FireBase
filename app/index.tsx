import { Link, useRouter } from 'expo-router';
import React, { useState,useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../assets/services/firebaseConfig';

export default function LoginScreen() {
  // Estados para armazenar os valores digitados

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [savedUser, setSavedUser] = useState<string | null>(null);

  //Hook de navegação
  const router = useRouter();

  //Verificar se há alguma sessão ja iniciada e armazenada no AsyncStorage
  useEffect(() => {
    const verificarUsuarioLogado = async () => {
      try {
        const usuarioSalvo = await AsyncStorage.getItem('@user');
        if (usuarioSalvo) {
          setSavedUser(usuarioSalvo);
          console.log("Usuário encontrado no AsyncStorage: ", JSON.parse(usuarioSalvo));
        }
      } catch (error) {
        console.log("Erro ao verificar Login: ", error);
      }
    };

    verificarUsuarioLogado();
  }, []);

  const handleContinueSavedUser = () => {
    const parsed = savedUser ? JSON.parse(savedUser) : null;
    const emailToUse = parsed?.email ?? email;
    router.push({ pathname: '/LoginSuccess', params: { email: emailToUse } });
  };

  const handleClearSavedUser = async () => {
    try {
      await AsyncStorage.removeItem('@user');
      setSavedUser(null);
      Alert.alert('Sessão removida', 'Dados de usuário salvos foram removidos.');
    } catch (error) {
      console.log('Erro ao limpar sessão:', error);
    }
  };

  // Função para realizar login com Firebase
  const handleLogin = () => {
    if (!email || !senha) {
      Alert.alert('Atenção', 'Preencha todos os campos!');
      return;
    }

    signInWithEmailAndPassword(auth, email, senha)
      .then(async (userCredential) => {
        const user = userCredential.user;
        await AsyncStorage.setItem('@user', JSON.stringify(user));
        router.push({ pathname: '/LoginSuccess', params: { email: user.email ?? email } });
      })
      .catch((error) => {
        console.log('Erro ao fazer login:', error);
        router.push({ pathname: '/LoginError', params: { message: error.message } });
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Realizar login</Text>


      {/* Campo Email */}
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        placeholderTextColor="#aaa"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      {/* Campo Senha */}
      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#aaa"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      {/* Botão */}
      <TouchableOpacity style={styles.botao} onPress={handleLogin}>
        <Text style={styles.textoBotao}>Login</Text>
      </TouchableOpacity>

      {savedUser ? (
        <View style={{ marginTop: 20, alignItems: 'center' }}>
          <Text style={{ color: '#fff', marginBottom: 8 }}>
            Conta salva: {JSON.parse(savedUser).email || JSON.parse(savedUser).displayName || 'Usuário'}
          </Text>
          <TouchableOpacity
            style={[styles.botao, { backgroundColor: '#6c757d', marginBottom: 8 }]}
            onPress={handleContinueSavedUser}
          >
            <Text style={styles.textoBotao}>Continuar como esse usuário</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.botao, { backgroundColor: '#a00' }]}
            onPress={handleClearSavedUser}
          >
            <Text style={styles.textoBotao}>Remover usuário salvo</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Link href="CadastrarScreen" style={{ marginTop: 20, color: 'white', marginLeft: 150 }}>
          Cadastre-se
        </Link>
      )}
    </View>
  );
}

// Estilização
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#1E1E1E',
    color: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  botao: {
    backgroundColor: '#00B37E',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
