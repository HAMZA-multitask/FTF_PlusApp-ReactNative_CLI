import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {navigationRef} from './rootNavigation';

import Welcome from '../screens/auth/welcome/Welcome';
import OnBoarding from '../screens/auth/onBoardings/OnBoardings';
import LogIn from '../screens/auth/login/Login';
import SignUp from '../screens/auth/signUp/SignUp';
import OtpVerification from '../screens/auth/otpVerification/OtpVerification';
import BottomTabNavigator from './bottomTabBar';
import {useAppSelector} from '../store';
import SessionDetail from '../screens/schedule/sessionDetail/SessionDetail';
import ForgetPassword from '../screens/auth/forgetPassword/ForgetPassword';
import PersonalDetail from '../screens/auth/personalDetail/PersonalDetail';
import ResetPassword from '../screens/auth/resetPassword/ResetPassword';

const AuthStack = createNativeStackNavigator();
function AuthScreens() {
  return (
    <AuthStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <AuthStack.Screen name="welcome" component={Welcome} />
      <AuthStack.Screen
        options={{
          animation: 'slide_from_right',
          animationDuration: 500,
        }}
        name="onBoardings"
        component={OnBoarding}
      />
      <AuthStack.Screen name="logIn" component={LogIn} />
      <AuthStack.Screen name="signUp" component={SignUp} />
      <AuthStack.Screen name="forgetPassword" component={ForgetPassword} />
      <AuthStack.Screen name="otpVerification" component={OtpVerification} />
      <AuthStack.Screen name="personalDetail" component={PersonalDetail} />
      <AuthStack.Screen name="resetPassword" component={ResetPassword} />
    </AuthStack.Navigator>
  );
}

const RootStack = createNativeStackNavigator();
function RootScreens() {
  return (
    <RootStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <RootStack.Screen name="mainTabs" component={BottomTabNavigator} />
      <RootStack.Screen name="SessionDetail" component={SessionDetail} />
    </RootStack.Navigator>
  );
}

function Route() {
  const isLoggedIn = useAppSelector(state => state.user.isLoggedIn);
  return (
    <NavigationContainer ref={navigationRef}>
      {isLoggedIn ? <RootScreens /> : <AuthScreens />}
    </NavigationContainer>
  );
}

export default Route;
