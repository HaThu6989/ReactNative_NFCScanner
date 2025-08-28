import React, {useState} from 'react';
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
import {useNavigation} from '@react-navigation/native';
import {BACKEND_URL} from '@env';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(undefined);
  const navigation = useNavigation();

  const newUser = {email, password};
  const handleSignup = () => {
    axios
      .post(`${BACKEND_URL}/signup`, newUser)
      .then(response => {
        console.log('Data from backend:', response.data);
        navigation.navigate('Login');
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
          <Text style={styles.title}>Signup</Text>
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
        <TouchableOpacity style={styles.btnCallApi} onPress={handleSignup}>
          <Animated.View>
            <Text style={styles.textBtn}>Signup</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Signup;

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
