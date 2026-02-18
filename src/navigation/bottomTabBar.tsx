import React, {FC} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ImageSourcePropType,
} from 'react-native';
import {
  createBottomTabNavigator,
  BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from '../screens/home/Home';
import {Fonts, useTheme} from '../shared/theme';
import {getImage} from '../assets/images/images';
import {hp, wp} from '../utils/dimensions/dimensions';
import {isShadowFeatureSupported} from '../utils/generals';
import Schedule from '../screens/schedule/schedule/Schedule';
import Workouts from '../screens/workouts/Workouts';
import {Text14} from '../components/Common/Text/Text';
import Notifications from '../screens/notification/Notification';
import {useAppDispatch} from '../store';
import {
  setIsLoggedIn,
  setToken,
  setUserData,
} from '../store/features/user/userSlice';

const Tab = createBottomTabNavigator();

const HomeStack = createNativeStackNavigator();
function HomeScreens() {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <HomeStack.Screen name="Home" component={Home} />
      <HomeStack.Screen name="notifications" component={Notifications} />
    </HomeStack.Navigator>
  );
}

const ScheduleStack = createNativeStackNavigator();
function ScheduleScreens() {
  return (
    <ScheduleStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <ScheduleStack.Screen name="Schedule" component={Schedule} />
    </ScheduleStack.Navigator>
  );
}

const FoodScreen: FC = () => (
  <View>
    <Text>Food Screen</Text>
  </View>
);

const PerksScreen: FC = () => (
  <View>
    <Text>Perks Screen</Text>
  </View>
);

const MoreScreen: FC = () => {
  const dispatch = useAppDispatch();
  const logout = () => {
    dispatch(setIsLoggedIn(false));
    dispatch(setToken(''));
    dispatch(setUserData(''));
  };
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <TouchableOpacity onPress={logout}>
        <Text>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  return (
    <View style={styles.tabContainer}>
      {state.routes.map((route, index: number) => {
        const {options} = descriptors[route.key];
        const label =
          typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const imageSource: ImageSourcePropType = getImage(
          route.name.toLowerCase(),
        );

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={[
              styles.tabItem,
              {
                flex: isFocused ? 2.3 : 1,
              },
            ]}>
            {isFocused ? (
              <View style={styles.activeTabContainer}>
                <View style={styles.activeTabContent}>
                  <Image
                    source={imageSource}
                    style={{
                      tintColor: isFocused ? COLORS.Primary : COLORS.DarkGray,
                      ...styles.icon,
                    }}
                    resizeMode="contain"
                  />
                  <Text14
                    textStyle={{
                      ...styles.activeText,
                      color: isFocused ? COLORS.Primary : COLORS.DarkGray,
                    }}>
                    {label}
                  </Text14>
                </View>
              </View>
            ) : (
              <Image
                source={imageSource}
                style={{
                  tintColor: COLORS.DarkGray,
                  ...styles.icon,
                }}
                resizeMode="contain"
              />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const BottomTabBar: FC = () => {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tab.Screen name="home" component={HomeScreens} />
      <Tab.Screen name="schedule" component={ScheduleScreens} />
      <Tab.Screen name="workouts" component={Workouts} />
      <Tab.Screen name="food" component={FoodScreen} />
      <Tab.Screen name="perks" component={PerksScreen} />
      <Tab.Screen name="more" component={MoreScreen} />
    </Tab.Navigator>
  );
};

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    tabContainer: {
      flexDirection: 'row',
      paddingVertical: hp('2'),
      backgroundColor: COLORS.TabBackground,
      paddingHorizontal: wp('4'),
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      justifyContent: 'space-between',
      position: 'absolute',
      bottom: 0,
      ...(isShadowFeatureSupported('boxShadow')
        ? COLORS.scheme === 'dark'
          ? {boxShadow: '0px -5px 7px rgba(215, 215, 215, 0.05)'}
          : {boxShadow: '0px -5px 7px rgba(0, 0, 0, 0.05)'}
        : {
            ...COLORS.shadow,
            shadowColor: COLORS.TextColor,
          }),
    },
    tabItem: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    activeTabContainer: {
      borderRadius: 12,
      width: '100%',
      paddingHorizontal: wp('0.5'),
    },
    activeTabContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: hp('1.25'),
    },
    icon: {
      width: wp('6'),
      height: wp('6'),
      marginRight: wp('2'),
    },
    activeText: {
      textTransform: 'capitalize',
      fontFamily: Fonts.SemiBold,
    },
  });

export default BottomTabBar;
