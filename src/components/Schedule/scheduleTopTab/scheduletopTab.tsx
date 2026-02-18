import React, {useState} from 'react';
import {View, TouchableOpacity} from 'react-native';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import Classes from '../classes/classes';
import {Text12} from '../../Common/Text/Text';
import {hp} from '../../../utils/dimensions/dimensions';

const TABS = ['Classes', 'Appointments', 'Events'];

const ScheduleTopTabs = () => {
  const [activeTab, setActiveTab] = useState('Classes');
  const colors = useTheme();
  const styles = createStyles(colors);

  const renderContent = () => {
    switch (activeTab) {
      case 'Classes':
        return <Classes />;
      case 'Appointments':
        return <Classes />;
      case 'Events':
        return <Classes />;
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

      <View style={{flex: 1, marginTop: hp('2')}}>{renderContent()}</View>
    </View>
  );
};

export default ScheduleTopTabs;
