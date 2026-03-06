import { View, Text, StyleSheet } from "react-native";  

export default function Home() {
  return (
    <View style={styles.main}>
      <Text>Bem-vindo à Home!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
});