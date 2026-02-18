import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import FastImage from 'react-native-fast-image';

import {Text10, Text12, Text15} from '../../../Common/Text/Text';
import {Fonts, useTheme} from '../../../../shared/theme';
import {HorizontalView} from '../../../Common';
import {getImage} from '../../../../assets/images/images';
import ConcentricProgress from '../concentricCircle/concentricCircle';

const NutritionHydrationCard = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  return (
    <View style={styles.card}>
      <HorizontalView>
        <Text15 textStyle={styles.title}>Nutrition + Hydration Progress</Text15>
        <FastImage
          source={getImage('kcal')}
          style={styles.kcalImg}
          resizeMode={FastImage.resizeMode.contain}
        />
      </HorizontalView>
      <Text12 textStyle={styles.date}>12th March 2025</Text12>
      <HorizontalView>
        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View style={[styles.dot, {backgroundColor: COLORS.Primary}]} />
            <Text10 textStyle={styles.legendText}>Calories</Text10>
          </View>

          <View style={styles.legendItem}>
            <View style={[styles.dot, {backgroundColor: COLORS.Blue}]} />
            <Text style={styles.legendText}>Water</Text>
          </View>

          <View style={styles.legendItem}>
            <View style={styles.macroDotContainer}>
              <View
                style={[styles.macroDot, {backgroundColor: COLORS.LightBlue}]}
              />
              <View
                style={[styles.macroDot, {backgroundColor: COLORS.Error}]}
              />
              <View
                style={[styles.macroDot, {backgroundColor: COLORS.BabyPink}]}
              />
            </View>

            <Text style={styles.legendText}>
              Macros (
              <Text style={{color: COLORS.BabyPink, fontSize: 9}}>•</Text>
              <Text style={styles.macroLabel}> Protein </Text>
              <Text style={{color: COLORS.Error, fontSize: 9}}>•</Text>
              <Text style={styles.macroLabel}> Fats </Text>
              <Text style={{color: COLORS.LightBlue, fontSize: 9}}>•</Text>
              <Text style={styles.macroLabel}> Carbs </Text>)
            </Text>
          </View>
        </View>
        <ConcentricProgress
          caloriesPercent={80}
          waterPercent={80}
          macros={{protein: 30, fats: 20, carbs: 30}}
        />
      </HorizontalView>
    </View>
  );
};

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    card: {
      backgroundColor: COLORS.Background,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingBottom: 6,
      paddingTop: 12,
      margin: 16,
      borderWidth: 1,
      borderColor: COLORS.Border,
      flexDirection: 'column',
      justifyContent: 'space-between',
      ...COLORS.carasoulShadow,
      shadowColor: COLORS.TextColor,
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
      marginBottom: 6,
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      marginRight: 6,
    },
    legendText: {
      fontSize: 10,
      color: COLORS.TextColor,
      fontWeight: '400',
    },
    kcalImg: {
      height: 21,
      width: 21,
    },
    macroDotContainer: {
      flexDirection: 'column',
      width: 10,
      height: 10,
      borderRadius: 5,
      overflow: 'hidden',
      marginRight: 6,
    },
    macroDot: {
      flex: 1,
      height: '100%',
    },
    macroLabel: {
      fontSize: 7,
      color: COLORS.TextColor,
      fontWeight: '400',
    },
  });

export default NutritionHydrationCard;
