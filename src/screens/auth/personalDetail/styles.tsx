import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    wrapper: {
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.Black : COLORS.GrayishWhite,
      paddingTop: hp('5'),
    },
    heading: {
      color: COLORS.Primary,
      fontFamily: Fonts.SemiBold,
      left: wp('6'),
    },
    logo: {
      height: 85,
      width: 90,
      alignSelf: 'center',
    },
    subHeading: {
      color: COLORS.TextColor,
      fontFamily: Fonts.SemiBold,
      fontWeight: '600',
    },
    subHeading2: {
      color: COLORS.TextColor,
      opacity: COLORS.scheme === 'dark' ? 0.8 : 0.4,
      lineHeight: 19,
      letterSpacing: 1,
      marginVertical: hp('1.2'),
      maxWidth: wp('80'),
      fontFamily: Fonts.Regular,
    },

    centeredContainer: {
      flex: 1,
      borderTopLeftRadius: 25,
      borderTopRightRadius: 25,
      ...(COLORS.scheme === 'dark'
        ? {
            borderTopColor: COLORS.Border,
            borderLeftWidth: 0.25,
            borderRightWidth: 0.25,
          }
        : {borderColor: COLORS.Border}),
      borderWidth: 1,
      marginTop: '3%',
    },
    frgtTxt: {
      color: COLORS.Error,
      alignSelf: 'flex-end',
      fontFamily: Fonts.SemiBold,
    },
    label: {
      color: COLORS.TextColor,
      marginLeft: wp('2'),
      opacity: COLORS.scheme === 'dark' ? 0.5 : 0.3,
      letterSpacing: 0,
      fontFamily: Fonts.Medium,
    },
    row: {
      justifyContent: 'center',
      alignSelf: 'center',
      marginTop: hp('10'),
    },

    icon: {
      width: wp('3.6'),
      height: hp('1.25'),
    },
    socialBtnsRow: {
      alignSelf: 'center',
      gap: 15,
    },
    dividerText: {
      fontFamily: Fonts.Medium,
      color: COLORS.TextColor,
    },
    dividerContainer: {
      flexDirection: 'row',
      gap: 15,
      alignSelf: 'center',
      marginVertical: hp('4.5'),
    },
    socialIcon: {
      padding: wp('3.2'),
      paddingVertical: wp('3.6'),
      borderColor: COLORS.Border,
      borderWidth: 1,
      borderRadius: 25,
    },
    signUpTxt: {color: COLORS.Primary, marginLeft: wp('1'), fontWeight: '500'},
    googleTxt: {
      color: COLORS.TextColor,
      marginHorizontal: wp('4'),
      opacity: 0.8,
      fontFamily: Fonts.SemiBold,
    },
    innerContainer: {
      paddingHorizontal: wp('6'),
      flex: 1,
      paddingBottom: hp('5'),
      paddingTop: hp('2.5'),
    },
    acntLabel: {
      color: COLORS.TextColor,
      fontFamily: Fonts.Light,
    },
    checkBoxRow: {flexDirection: 'row', marginTop: hp('1')},
    errStyle: {
      marginTop: hp('0.5'),
      color: COLORS.Error,
    },
  });

export default createStyles;
