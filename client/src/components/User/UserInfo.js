import {StyleSheet, Text, View} from 'react-native';
import React from 'react';

const UserInfo = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Info</Text>
    </View>
  );
};

export default UserInfo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 25,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'teal',
    marginBottom: 30,
  },
});
