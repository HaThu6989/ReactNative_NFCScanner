import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

const NotSupportNfc = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Votre appareil ne prend pas en charge NFC
      </Text>
    </View>
  );
};

export default NotSupportNfc;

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
