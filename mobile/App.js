
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  ScrollView
} from 'react-native';

import * as Speech from 'expo-speech';

import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent
} from 'expo-speech-recognition';

const API_URL = 'https://jarvis-ai-assistant-3il8.onrender.com';

export default function App() {
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(
    'Hello Sir. How can I help you?'
  );
  const [transcript, setTranscript] = useState('');

  useSpeechRecognitionEvent('start', () => {
    setListening(true);
  });

  useSpeechRecognitionEvent('end', () => {
    setListening(false);
  });

  useSpeechRecognitionEvent('result', (event) => {
    const text = event.results?.[0]?.transcript || '';
    setTranscript(text);

    if (event.isFinal && text.trim()) {
      askJarvis(text.trim());
    }
  });

  useSpeechRecognitionEvent('error', (event) => {
    setListening(false);
    setMessage('Voice error: ' + event.message);
  });

  const askJarvis = async (text) => {
    setLoading(true);
    setMessage('JARVIS is thinking...');

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: text
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Server error');
      }

      const reply = data.reply || 'No response received';

      setMessage(reply);

      Speech.speak(reply, {
        language: 'en-IN',
        rate: 0.9,
        pitch: 0.9
      });

    } catch (error) {
      setMessage('Connection error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const startListening = async () => {
    try {
      Speech.stop();

      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        setMessage('Please allow microphone permission.');
        return;
      }

      setTranscript('');
      setMessage('Listening... Speak now.');

      ExpoSpeechRecognitionModule.start({
        lang: 'en-IN',
        interimResults: true,
        continuous: false
      });

    } catch (error) {
      setMessage('Microphone error: ' + error.message);
    }
  };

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

      <Text style={styles.status}>
        {listening
          ? 'LISTENING'
          : loading
          ? 'THINKING'
          : 'SYSTEM ONLINE'}
      </Text>

      <Text style={styles.transcript}>
        {transcript}
      </Text>

      <ScrollView style={styles.messageBox}>
        <Text style={styles.message}>{message}</Text>
      </ScrollView>

      {loading && (
        <ActivityIndicator color="#00D9FF" size="large" />
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={startListening}
        disabled={loading || listening}
      >
        <Text style={styles.buttonText}>
          {listening ? '🎙 LISTENING...' : '🎙 TALK TO JARVIS'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        POWERED BY GEMINI AI
      </Text>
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
    marginVertical: 35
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
  transcript: {
    color: '#00D9FF',
    fontSize: 14,
    marginTop: 15
  },
  messageBox: {
    maxHeight: 130,
    width: '100%',
    marginTop: 15
  },
  message: {
    color: 'white',
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 25
  },
  button: {
    backgroundColor: '#007B9E',
    padding: 18,
    borderRadius: 30,
    marginTop: 25
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  footer: {
    color: '#7199B5',
    fontSize: 10,
    marginTop: 25
  }
});
