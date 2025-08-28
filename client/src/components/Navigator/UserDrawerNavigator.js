import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import UserInfo from '../User/UserInfo';
import ContentUserNavigator from '../User/ContentUserNavigator';

const Drawer = createDrawerNavigator();

const UserDrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: 'transparent',
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTitle: '',
      }}
      drawerContent={props => <ContentUserNavigator {...props} />}>
      <Drawer.Screen component={UserInfo} name="Information" />
    </Drawer.Navigator>
  );
};

export default UserDrawerNavigator;
