import {StyleSheet, Text, View} from 'react-native';
import React, {useContext} from 'react';
import {AuthContext} from '../../context/AuthProvider';

const Logout = () => {
  const {logOutUser} = useContext(AuthContext);
  return logOutUser();
};

export default Logout;

const styles = StyleSheet.create({});
