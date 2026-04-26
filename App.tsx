import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  Switch,
  ScrollView,
  Linking,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

type RootStackParamList = {
  Home: undefined;
  Sobre: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type SocialButtonProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  url: string;
};

function SocialButton({ icon, title, url }: SocialButtonProps) {
  return (
    <TouchableOpacity style={styles.socialButton} onPress={() => Linking.openURL(url)}>
      <Ionicons name={icon} size={20} color="#00d4ff" />
      <Text style={styles.socialText}>{title}</Text>
    </TouchableOpacity>
  );
}

function HomeScreen({ navigation }: any) {
  const [enabled, setEnabled] = useState(false);

  const handleSwitch = () => {
    setEnabled(!enabled);
    Alert.alert('Switch pressionado');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>DEV.SPOT</Text>

      <Image
        source={require('./assets/muri_klp.jpeg')}
        style={styles.profileImage}
      />

      <Text style={styles.title}>Eleve seu negócio digital a outro nível</Text>
      <Text style={styles.description}>
        Olá! Sou uma desenvolvedora Front-end apaixonada por interfaces modernas.
      </Text>

      <TouchableOpacity style={styles.mainButton} onPress={() => navigation.navigate('Sobre')}>
        <Text style={styles.buttonText}>Sobre mim</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.mainButton} onPress={() => Alert.alert('Entre em contato')}>
        <Text style={styles.buttonText}>Entre em contato!</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Acesse minhas redes:</Text>

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Alterar visualização</Text>
        <Switch value={enabled} onValueChange={handleSwitch} />
      </View>

      <SocialButton icon="logo-github" title="GitHub" url="https://github.com/murilokloppel" />
      <SocialButton icon="logo-linkedin" title="LinkedIn" url="https://www.linkedin.com/in/murilo-kloppel/" />
      <SocialButton icon="logo-instagram" title="Instagram" url="https://www.instagram.com/murilokloppel/?hl=pt-br" />
      
    </ScrollView>
  );
}

function AboutScreen() {
  return (
    <View style={styles.aboutContainer}>
      <Text style={styles.aboutTitle}>Sobre mim</Text>
      <Text style={styles.aboutText}>
        Sou Murilo Kloppel e estou me formando em ADS, futuro analista de dados!
        {'\n\n'}
       <Text style={styles.aboutText}>
        Sou estudante de Análise e Desenvolvimento de Sistemas e atualmente estou vivendo uma transição de carreira para a área de tecnologia.
        {'\n\n'}
        Sempre gostei de entender como as coisas funcionam e foi isso que me aproximou da área de dados, onde encontrei uma forma de unir curiosidade, análise e aprendizado constante.
        {'\n\n'}        
        Meu objetivo é continuar aprendendo, crescer profissionalmente e construir uma carreira sólida em uma área com a qual realmente me identifico.
</Text>
      </Text>

      <Text style={styles.footer}>Desenvolvido para atividade acadêmica</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Sobre" component={AboutScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#071a2f',
    padding: 20,
    alignItems: 'center',
  },
  logo: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  profileImage: {
    width: 180,
    height: 180,
    borderRadius: 20,
    marginBottom: 20,
  },
  title: {
    color: '#00d4ff',
    fontSize: 24,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  mainButton: {
    backgroundColor: '#00d4ff',
    width: '100%',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  buttonText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    marginTop: 20,
    marginBottom: 10,
  },
  switchRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  switchText: {
    color: '#fff',
  },
  socialButton: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#00d4ff',
    padding: 14,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 10,
  },
  socialText: {
    color: '#fff',
  },
  aboutContainer: {
    flex: 1,
    backgroundColor: '#071a2f',
    padding: 25,
    justifyContent: 'space-between',
  },
  aboutTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 30,
  },
  aboutText: {
    color: '#d9d9d9',
    fontSize: 16,
    lineHeight: 28,
  },
  footer: {
    color: '#00d4ff',
    textAlign: 'center',
    marginBottom: 20,
  },
});