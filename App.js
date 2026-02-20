import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';


export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.perfilContainer}>
        <Image style={styles.img} source={require("./assets/profile.jpg")} />
          <View style={styles.Text}>
          <Text style={styles.Text}>Dev Junior</Text>
          </View>
          <View style={styles.Text2}>
            <Text style={styles.Text2}>Full Stack Developer</Text>
          </View>
          <View style={styles.redes}>
            <Ionicons name="logo-github" size={40} color='#d4d4d4' />
            <Ionicons name="logo-linkedin" size={40} color='#d4d4d4'/>
            <Ionicons name="mail-sharp" size={40} color='#d4d4d4' />
          </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footer}>Gustavo Victor Ferreira</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  
  container: {
    flex: 1,
    backgroundColor: '#640707',
    alignItems: 'center',
    justifyContent: 'center',
  },

  perfilContainer: {
    alignItems: "center",
    backgroundColor: "#3d0404",
    borderRadius: 20,
    height: 370,
    width: 300,
    boxShadow: "0px 2px 7px #dfdfdf",
    shadowOpacity: 0.2,

  },

  img: {
    width: 150,
    height: 150,
    borderRadius: 100,
    marginTop: 20,
    boxShadow: "0px 2px 7px #dfdfdf",
    shadowOpacity: 0.2,
  },

  Text: {
    fontSize: 35,
    fontWeight: "bold",
    marginTop: 10,
    fontWeight: "bold",
    color: "#d4d4d4",

  },

  Text2: {
    color: "#d4d4d4",
    marginTop: 5,
    fontSize: 17,
  },

  redes: {
    flexDirection: "row",
    marginTop: 40,
    gap: 20
  },

  footer: {
    color: "#d4d4d4",
    marginTop: 20,
    fontSize: 15,
  }
});
