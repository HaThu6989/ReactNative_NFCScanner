import React, {useContext, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Animated,
  ScrollView,
} from 'react-native';
import axios from 'axios';
import {AuthContext} from '../../context/AuthProvider';
import {BACKEND_URL} from '@env';

const Login = () => {
  const {storeToken, authenticateUser} = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(undefined);

  const userLogin = {email, password};

  const handleLogin = () => {
    axios
      .post(`${BACKEND_URL}/login`, userLogin)
      .then(response => {
        console.log('Data from backend:', response?.data.authToken);
        storeToken(response?.data?.authToken);
        authenticateUser();
      })
      .catch(error => {
        const errorMessage = error.response.data.message;
        console.log('Error:', errorMessage);
        setError(errorMessage);
      });
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={{height: 100}}>
          <Text style={styles.title}>Login</Text>
          {error && <Text style={{color: 'orange'}}>{error}</Text>}
        </View>

        <View>
          <Text style={styles.titleInput}>Email</Text>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={text => setEmail(text)}
            style={styles.input}
          />
        </View>
        <View>
          <Text style={styles.titleInput}>Password</Text>
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={text => setPassword(text)}
            secureTextEntry // Ẩn mật khẩu
            style={styles.input}
          />
        </View>
        <TouchableOpacity style={styles.btnCallApi} onPress={handleLogin}>
          <Animated.View>
            <Text style={styles.textBtn}>Login</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 25,
    marginTop: 70,
  },
  input: {
    height: 50,
    width: 300,
    borderRadius: 8,
    fontSize: 16,
    paddingLeft: 10,
    marginBottom: 20,
    backgroundColor: 'lightgray',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'teal',
    marginBottom: 30,
  },
  titleInput: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'left',
    marginBottom: 10,
  },
  btnCallApi: {
    height: 45,
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    fontSize: 18,
    color: 'white',
    backgroundColor: 'teal',
  },
  textBtn: {
    color: 'white',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 16,
  },
});
