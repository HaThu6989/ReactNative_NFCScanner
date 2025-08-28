import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Button } from 'react-native-paper';
import NdefMessage from './NdefMessage';

function InfoNfcTag({route}) {
  const tag = route.params?.data;

  const navigation = useNavigation();
  const handleComeBackScan = () => {
    navigation.navigate('ScanNfcTag');
  };

  const getTechList = tag => {
    let techs = [];
    if (Platform.OS === 'ios') {
      if (!tag.tech) {
        // it might happen when we use legacy `registerTagEvent`
        return ['Ndef'];
      }
      techs.push(tag.tech);
    } else {
      techs = tag.techTypes;
    }
    return techs.map(tech => tech.replace(/android\.nfc\.tech\./, ''));
  };

  const techs = getTechList(tag);

  const ndef =
    Array.isArray(tag.ndefMessage) && tag.ndefMessage.length > 0
      ? tag.ndefMessage[0]
      : null;

  return (
    <>
      <View style={styles.wrapperTitle}>
        <Text style={styles.title}>TAG DETAIL</Text>

        <TouchableOpacity style={styles.btnReturn} onPress={handleComeBackScan}>
          <Text style={styles.textBtn}>Return</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.wrapperContent}>
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>UID</Text>
          <Text style={{color: 'grey'}}>{tag.id || '---'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>TECHNOLOGIES</Text>
          <View style={styles.row}>
            {techs.map(tech => (
              <Button
                key={tech}
                mode="outlined"
                style={{marginRight: 5, marginBottom: 5}}>
                {tech}
              </Button>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>NDEF</Text>
          {ndef ? <NdefMessage ndef={ndef} /> : <Text>---</Text>}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>TAG OBJECT</Text>
          <Text style={{color: 'grey'}}>{JSON.stringify(tag, null, 2)}</Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  wrapperTitle: {
    flexDirection: 'row',
    margin: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  wrapperContent: {
    flex: 1,
    padding: 10,
  },
  title: {
    fontSize: 30,
    color: 'teal',
    fontWeight: '600',
  },
  btnReturn: {
    backgroundColor: 'lightgray',
    height: 40,
    width: 100,
    borderRadius: 8,
    justifyContent: 'center',
  },
  textBtn: {
    color: 'gray',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  section: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'white',
    marginBottom: 15,
  },
  sectionLabel: {
    fontSize: 16,
    marginBottom: 5,
    color: 'black',
    fontWeight: '600',
  },
});

export default InfoNfcTag;
