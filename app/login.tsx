import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, GestureResponderEvent } from 'react-native';
import styles from './css/style';
import { Image } from "react-native";
import { Link } from 'expo-router';

export default function App() {
  function onPressLearnMore(event: GestureResponderEvent): void {
    throw new Error('Function not implemented.');
  }

  return (
    <View style={styles.container}>
      <Image style={{width:300, height:50}} source={require("../assets/sesi.png")} />

      <Text>Login</Text>
      <TextInput placeholder="Insira seu cpf" style={styles.input} />
      <Text>Senha</Text>
      <TextInput placeholder="Insira sua senha" style={styles.input} />

      <Link href={'esqueceu a senha'}>Cadastrar</Link>
      <Link href={'esqueceu a senha'}>Esqueceu a senha</Link>

      <Button
        onPress={onPressLearnMore}
        title="Entrar"
        color="#151784"
        accessibilityLabel="Learn more about this purple button"
      />




      <StatusBar style="auto" />
    </View>


  );
}