import React, {useState} from 'react';
import {View, TouchableOpacity} from 'react-native';

import {useTheme} from '../../../shared/theme';
import MyWorkout from '../myWorkOut/myWorkout';
import {Text12} from '../../Common/Text/Text';
import OnDemand from '../onDemand/onDemand';
import createStyles from './styles';

const TABS = ['MyWorkouts', 'OnDemands'];

const WorkoutTopTabs = () => {
  const [activeTab, setActiveTab] = useState<string>('MyWorkouts');
  const colors = useTheme();
  const styles = createStyles(colors);

  const renderContent = () => {
    switch (activeTab) {
      case 'MyWorkouts':
        return <MyWorkout />;
      case 'OnDemands':
        return <OnDemand />;
      default:
        return null;
    }
  };

  return (
    <View style={{flex: 1}}>
      <View style={styles.tabBar}>
        {TABS.map(tab => {
          const isFocused = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tabItem,
                {
                  backgroundColor: isFocused
                    ? colors.scheme === 'dark'
                      ? colors.LightPurple
                      : colors.PrimaryLightest
                    : 'transparent',
                },
              ]}>
              <Text12
                textStyle={[
                  styles.tabText,
                  {
                    color: isFocused
                      ? colors.Primary
                      : colors.scheme === 'dark'
                      ? colors.DarkGray
                      : colors.BlackGray,
                  },
                ]}>
                {tab}
              </Text12>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.container}>{renderContent()}</View>
    </View>
  );
};

export default WorkoutTopTabs;
