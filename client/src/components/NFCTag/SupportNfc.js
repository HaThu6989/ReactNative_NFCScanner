import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import ScanNfcTag from './ScanNfcTag';
import InfoNfcTag from './InfoNfcTag';

const Stack = createStackNavigator();

const SupportNfc = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen component={ScanNfcTag} name="ScanNfcTag" />
      <Stack.Screen component={InfoNfcTag} name="InfoNfcTag" />
    </Stack.Navigator>
  );
};

export default SupportNfc;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 25,
  },
  title: {
    fontSize: 25,
    color: 'teal',
    marginBottom: 50,
    textAlign: 'center',
  },
});
