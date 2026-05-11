import React, { useState } from 'react';
import { Button, Text, View, StyleSheet, TextInput, Alert } from 'react-native';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }
    Alert.alert('Success', `Logged in with ${email}`);
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#999"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <Button title="Submit" onPress={handleSubmit} />

      <View style={styles.linksContainer}>
        <Text style={styles.link} onPress={() => { }}>
          Lost your password?
        </Text>
      </View>

      <View style={styles.linksContainer}>
        <Text style={styles.linkText}>
          Not a member?{' '}
          <Text style={styles.link} onPress={() => { }}>
            Register
          </Text>
        </Text>
      </View>
    </View>
  );
}

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff'
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    margin: 10,
    fontSize: 16,
    color: '#333'
  },
  title: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24
  },
  linksContainer: {
    marginTop: 16,
    alignItems: 'center'
  },
  linkText: {
    fontSize: 14,
    color: '#666'
  },
  link: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600'
  }
});