import React, {useContext} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import {AuthContext} from '../../context/AuthProvider';

const ContentUserNavigator = props => {
  const {user, logOutUser} = useContext(AuthContext);
  return (
    <View style={{flex: 1}}>
      <DrawerContentScrollView {...props}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 20,
            backgroundColor: '#f6f6f6',
            marginBottom: 20,
          }}>
          <View>
            <Text>{user?.email}</Text>
          </View>
          <Image
            source={{
              uri:
                user?.avatar ||
                'https://assets.stickpng.com/images/580b57fcd9996e24bc43c325.png',
            }}
            style={{width: 60, height: 60, borderRadius: 30}}
          />
        </View>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
      <TouchableOpacity
        style={{
          position: 'absolute',
          right: 0,
          left: 0,
          bottom: 100,
          backgroundColor: '#f6f6f6',
          padding: 20,
        }}
        onPress={() => logOutUser()}>
        <Text>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ContentUserNavigator;
