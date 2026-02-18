import {StyleSheet} from 'react-native';
import {Fonts} from '../../../shared/theme';
import {hp, wp} from '../../../utils/dimensions/dimensions';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    wrapper: {
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.Black : COLORS.GrayishWhite,
    },
    container: {flex: 1, paddingTop: hp('5')},
    heading: {
      color: COLORS.Primary,
      fontFamily: Fonts.SemiBold,
      left: wp('6'),
      marginBottom: hp('2.5'),
    },
    logo: {
      height: 85,
      width: 90,
      alignSelf: 'center',
      marginTop: hp('7'),
    },
    subHeading: {
      color: COLORS.TextColor,
      fontFamily: Fonts.SemiBold,
    },
    subHeading2: {
      color: COLORS.TextColor,
      opacity: COLORS.scheme === 'dark' ? 0.8 : 0.5,
      lineHeight: 17,
      letterSpacing: 0,
      marginTop: hp('0.8'),
      fontFamily: Fonts.Medium,
      marginBottom: hp('2'),
    },
    centeredContainer: {
      borderTopLeftRadius: 25,
      borderTopRightRadius: 25,
      paddingVertical: hp('1.5'),
      backgroundColor: COLORS.scheme === 'dark' ? COLORS.Black : COLORS.White,
      ...(COLORS.scheme === 'dark'
        ? {
            borderTopColor: COLORS.Border,
            borderLeftWidth: 0.25,
            borderRightWidth: 0.25,
          }
        : {borderColor: COLORS.Border}),

      borderWidth: 1,
    },
    row: {
      justifyContent: 'center',
      alignSelf: 'center',
      marginTop: hp('13'),
      marginBottom: hp('4'),
    },
    icon: {
      width: wp('3.6'),
      height: hp('1.25'),
    },
    signInTxt: {
      color: COLORS.Primary,
      marginLeft: wp('1'),
      fontFamily: Fonts.SemiBold,
    },
    innerContainer: {paddingHorizontal: wp('6')},
    acntTxt: {
      color: COLORS.TextColor,
      fontFamily: Fonts.Light,
    },
    bottom: {position: 'absolute', bottom: 0},
  });

export default createStyles;
