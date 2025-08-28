import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Platform} from 'react-native';
import NfcManager, {NfcEvents, NfcTech} from 'react-native-nfc-manager';
import AndroidPrompt from './AndroidPrompt';
import {useNavigation} from '@react-navigation/native';

function ScanNfcTag() {
  const [androidPrompt, setAndroidPrompt] = useState(false);
  const [tagResult, setTagResult] = useState(null);

  const navigation = useNavigation();

  useEffect(() => {
    NfcManager.setEventListener(NfcEvents.DiscoverTag, tag => {
      setTagResult(tag);
      tag && setAndroidPrompt(false);
      navigation.navigate('InfoNfcTag', {data: tag});
    });
    return () => {
      NfcManager.setEventListener(NfcEvents.DiscoverTag, null);
    };
  }, []);

  const readNdef = async () => {
    await NfcManager.registerTagEvent();
    Platform.OS === 'android' && setAndroidPrompt(true);
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}> NFC React Native</Text>
      <TouchableOpacity style={styles.btnStart} onPress={readNdef}>
        <Text style={styles.textBtn}>START</Text>
      </TouchableOpacity>
      <AndroidPrompt
        androidPrompt={androidPrompt}
        tagResult={tagResult}
        setAndroidPrompt={setAndroidPrompt}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 25,
  },
  title: {
    fontSize: 40,
    color: 'teal',
    marginBottom: 50,
  },
  btnStart: {
    backgroundColor: 'darkgray',
    height: 50,
    width: 200,
    borderRadius: 8,
    justifyContent: 'center',
  },
  textBtn: {
    color: 'white',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 16,
  },
});

export default ScanNfcTag;
