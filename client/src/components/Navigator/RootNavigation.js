import React from 'react';
import {
  createStackNavigator,
  CardStyleInterpolators,
} from '@react-navigation/stack';
import BottomTabsNavigation from './BottomTabsNavigation';
import Signup from '../Auth/Signup';
import Login from '../Auth/Login';

const RootStack = createStackNavigator();

const RootNavigation = () => {
  return (
    <RootStack.Navigator
      screenOptions={{
        headerShown: false,
        presentation: 'modal',
        cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
      }}>
      <RootStack.Screen
        name="BottomTabs"
        component={BottomTabsNavigation}
        options={{animationEnabled: false}}
      />
      <RootStack.Screen name="Signup" component={Signup} />
      <RootStack.Screen name="Login" component={Login} />
    </RootStack.Navigator>
  );
};

export default RootNavigation;
