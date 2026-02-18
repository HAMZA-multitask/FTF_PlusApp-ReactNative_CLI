import React from 'react';
import {View, StyleSheet} from 'react-native';
import FastImage from 'react-native-fast-image';

import {Text12, Text15} from '../../../Common/Text/Text';
import {HorizontalView} from '../../../Common';
import {getImage} from '../../../../assets/images/images';
import {Fonts, useTheme} from '../../../../shared/theme';
import ProgressBar from '../progressBar/progressBar';
import {hp} from '../../../../utils/dimensions/dimensions';

const CrewCard = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  return (
    <View style={styles.card}>
      <HorizontalView>
        <Text15 textStyle={styles.title}>Consistency Crew Achievement </Text15>
        <FastImage
          source={getImage('calendar')}
          style={styles.calendarImg}
          resizeMode={FastImage.resizeMode.contain}
        />
      </HorizontalView>
      <Text12 textStyle={styles.date}>8/16 sessions</Text12>

      <ProgressBar
        progress={10 / 16}
        labelText="March 2025"
        labelColor={COLORS.Primary}
        filledColor={COLORS.PrimaryLightest}
        unfilledColor={COLORS.Primary}
        borderColor={COLORS.Primary}
        borderWidth={3}
        height={17}
        borderRadius={20}
      />
      <Text12 textStyle={styles.label}>You're On Track!</Text12>
    </View>
  );
};

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    card: {
      backgroundColor: COLORS.Background,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingBottom: 4,
      paddingTop: 10,
      margin: 16,
      // marginTop: 0,
      borderWidth: 1,
      borderColor: COLORS.Border,
      flexDirection: 'column',
      justifyContent: 'space-between',
      ...COLORS.carasoulShadow,
      // height: hp('15'),
    },
    title: {
      fontFamily: Fonts.Bold,
      color: COLORS.TextColor,
    },
    date: {
      color: COLORS.TextColor,
      marginTop: 6,
      marginBottom: hp('1'),
      fontWeight: '400',
    },
    calendarImg: {
      height: 21,
      width: 21,
    },
    label: {
      color: COLORS.Error,
      fontFamily: Fonts.Medium,
      textAlign: 'center',
      marginTop: hp('2'),
      marginBottom: hp('1'),
    },
  });

export default CrewCard;
