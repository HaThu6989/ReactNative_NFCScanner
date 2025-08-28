import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  Image,
} from 'react-native';
import wirelessIcon from '../../../images/wireless.png';

const AndroidPrompt = props => {
  const {androidPrompt, setAndroidPrompt, tagResult} = props;
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (androidPrompt) {
      Animated.timing(animValue, {
        duration: 300,
        toValue: 1,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(animValue, {
        duration: 300,
        toValue: 1,
        useNativeDriver: true,
      }).start(() => {
        setAndroidPrompt(false);
      });
    }
  }, [androidPrompt]);

  const handleCancel = () => {
    setAndroidPrompt(false);
  };

  const backDropAnimStyle = {
    opacity: animValue,
  };

  const promptAnimStyle = {
    transform: [
      {
        translateY: animValue.interpolate({
          inputRange: [0, 1],
          outputRange: [500, 0],
        }),
      },
    ],
  };

  return (
    <Modal visible={androidPrompt} transparent={true}>
      <View style={styles.content}>
        <Animated.View
          style={[styles.backdrop, StyleSheet.absoluteFill, backDropAnimStyle]}
        />
        <Animated.View style={[styles.prompt, promptAnimStyle]}>
          <Text style={styles.hintTitle}>{'Prêt à scanner'} </Text>
          <Image
            source={wirelessIcon}
            style={{width: '14%', marginBottom: 20}}
          />
          <Text style={styles.hint}>Please tap NFC Tags</Text>
          <TouchableOpacity style={styles.btn} onPress={handleCancel}>
            <Text style={{color: 'black'}}>Annuler</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  content: {flex: 1},
  backdrop: {
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  prompt: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    width: Dimensions.get('window').width - 2 * 20,
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  hintTitle: {fontSize: 24, marginBottom: 20, color: 'gray'},
  hint: {fontSize: 18, marginBottom: 20, color: 'black'},
  btn: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 15,
    backgroundColor: 'lightgray',
  },
});

export default AndroidPrompt;
