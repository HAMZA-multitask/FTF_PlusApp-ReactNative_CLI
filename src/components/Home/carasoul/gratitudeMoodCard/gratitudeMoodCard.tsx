import React from 'react';
import {View, StyleSheet} from 'react-native';

import {Text10, Text12, Text15} from '../../../Common/Text/Text';
import {Fonts, useTheme} from '../../../../shared/theme';
import GraditudeMoodCircle from '../gratitudeMoodCircle/gradtitudeMoodCircle';
import {hp} from '../../../../utils/dimensions/dimensions';

const GratitudeMoodCard = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  return (
    <View style={styles.card}>
      <View>
        <Text15 textStyle={styles.title}>Gratitude/Mood Logging</Text15>

        <Text12 textStyle={styles.date}>Today’s</Text12>
        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View style={[styles.dot, {backgroundColor: COLORS.Primary}]} />
            <Text12 textStyle={styles.legendText}>Gratitude At 55% </Text12>
          </View>

          <View style={styles.legendItem}>
            <View
              style={[styles.dot, {backgroundColor: COLORS.PrimaryLightest}]}
            />
            <Text12 textStyle={styles.legendText}>Mood At 45%</Text12>
          </View>
        </View>
      </View>
      <View>
        <GraditudeMoodCircle moodPercentage={40} gratitudePercentage={45} />
        <Text10 textStyle={styles.streakTxt}>Streak 3 Days</Text10>
      </View>
    </View>
  );
};

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    card: {
      backgroundColor: COLORS.White,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingBottom: 4,
      paddingTop: 10,
      margin: 16,
      borderWidth: 1,
      borderColor: COLORS.Border,
      flexDirection: 'row',
      justifyContent: 'space-between',
      ...COLORS.carasoulShadow,
      minHeight: hp('15'),
    },
    title: {
      fontFamily: Fonts.Bold,
      color: COLORS.TextColor,
    },
    date: {
      color: COLORS.TextColor,
      marginTop: 6,
      marginBottom: 1,
      fontWeight: '400',
    },
    legendContainer: {
      marginTop: 4,
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: hp('1.5'),
    },
    dot: {
      width: 15,
      height: 15,
      borderRadius: 10,
      marginRight: 6,
    },
    legendText: {
      color: COLORS.TextColor,
      fontWeight: '400',
    },
    macroDot: {
      flex: 1,
      height: '100%',
    },
    streakTxt: {
      color: COLORS.Error,
      fontFamily: Fonts.SemiBold,
      textAlign: 'center',
    },
  });

export default GratitudeMoodCard;
