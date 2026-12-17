
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>J.A.R.V.I.S</Text>
      <Text style={styles.subtitle}>
        JUST A RATHER VERY INTELLIGENT SYSTEM
      </Text>

      <View style={styles.circle}>
        <Text style={styles.arc}>◉</Text>
      </View>

      <Text style={styles.status}>SYSTEM ONLINE</Text>

      <Text style={styles.message}>
        Hello Sir. How can I help you?
      </Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>🎙  TALK TO JARVIS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050D18',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  title: {
    color: '#00D9FF',
    fontSize: 38,
    fontWeight: 'bold',
    letterSpacing: 5
  },
  subtitle: {
    color: '#7199B5',
    fontSize: 9,
    marginTop: 10
  },
  circle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 3,
    borderColor: '#00D9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 45
  },
  arc: {
    color: '#00D9FF',
    fontSize: 90
  },
  status: {
    color: '#00FF9D',
    fontSize: 17,
    fontWeight: 'bold'
  },
  message: {
    color: 'white',
    fontSize: 18,
    marginTop: 25
  },
  button: {
    backgroundColor: '#007B9E',
    padding: 18,
    borderRadius: 30,
    marginTop: 35
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  }
});
