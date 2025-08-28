import React, {useEffect, useState} from 'react';
import {StyleSheet} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {BACKEND_URL} from '@env';

const AuthContext = React.createContext();

const AuthProvider = props => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  const storeToken = token => {
    AsyncStorage.setItem('authToken', token);
  };

  useEffect(() => {
    authenticateUser();
  }, []);

  const authenticateUser = async () => {
    const storeToken = await AsyncStorage.getItem('authToken');

    if (storeToken) {
      axios
        .get(`${BACKEND_URL}/verify`, {
          headers: {Authorization: `Bearer ${storeToken}`},
        })
        .then(response => {
          const user = response.data;
          setIsLoggedIn(true);
          setIsLoading(false);
          setUser(user);
        })
        .catch(error => {
          setIsLoggedIn(false);
          setIsLoading(false);
          setUser(null);
        });
    } else {
      setIsLoggedIn(false);
      setIsLoading(false);
      setUser(null);
    }
  };

  const removeToken = () => {
    AsyncStorage.removeItem('authToken');
  };

  const logOutUser = () => {
    removeToken();
    authenticateUser();
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        isLoading,
        user,
        storeToken,
        authenticateUser,
        logOutUser,
      }}>
      {props.children}
    </AuthContext.Provider>
  );
};

export {AuthProvider, AuthContext};

const styles = StyleSheet.create({});
