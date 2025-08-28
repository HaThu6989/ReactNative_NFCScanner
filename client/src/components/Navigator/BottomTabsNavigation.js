import React, {useContext} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Signup from '../Auth/Signup';
import CheckSupportNfc from '../NFCTag/CheckSupportNfc';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Login from '../Auth/Login';
import {AuthContext} from '../../context/AuthProvider';
import HomeScreen from '../Screen/HomeScreen';
import UserDrawerNavigator from './UserDrawerNavigator';

const Tab = createBottomTabNavigator();

function BottomTabsNavigation() {
  const {isLoggedIn} = useContext(AuthContext);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 60,
          position: 'absolute',
          elevation: 0,
          backgroundColor: 'teal',
          paddingBottom: 7,
        },
        tabBarActiveTintColor: 'khaki',
        tabBarInactiveTintColor: 'white',
      }}>
      {isLoggedIn && (
        <Tab.Screen
          name="User"
          component={UserDrawerNavigator}
          options={{
            tabBarBadgeStyle: {backgroundColor: 'khaki'},
            tabBarIcon: ({focused, color, size}) => {
              return <Icon name="account-details" size={size} color={color} />;
            },
          }}
        />
      )}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          // tabBarBadge: 6,
          tabBarBadgeStyle: {backgroundColor: 'khaki'},
          tabBarIcon: ({focused, color, size}) => {
            return <Icon name="home" size={size} color={color} />;
          },
        }}
      />
      {!isLoggedIn && (
        <Tab.Screen
          name="Signup"
          component={Signup}
          options={{
            tabBarHideOnKeyboard: true,
            tabBarIcon: ({focused, color, size}) => {
              return <Icon name="login-variant" size={size} color={color} />;
            },
          }}
        />
      )}

      {!isLoggedIn && (
        <Tab.Screen
          name="Login"
          component={Login}
          options={{
            tabBarHideOnKeyboard: true,
            tabBarIcon: ({focused, color, size}) => {
              return <Icon name="account" size={size} color={color} />;
            },
          }}
        />
      )}
      {isLoggedIn && (
        <Tab.Screen
          name="ScanNFC"
          component={CheckSupportNfc}
          options={{
            tabBarIcon: ({focused, color, size}) => {
              return (
                <Icon name="nfc-search-variant" size={size} color={color} />
              );
            },
          }}
        />
      )}
    </Tab.Navigator>
  );
}

export default BottomTabsNavigation;
