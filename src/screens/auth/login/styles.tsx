import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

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
    },
    logo: {
      height: 85,
      width: 90,
      alignSelf: 'center',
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
      marginTop: hp('1.2'),
      maxWidth: wp('80'),
      fontFamily: Fonts.Medium,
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
      marginTop: '4%',
    },
    frgtTxt: {
      color: COLORS.Error,
      alignSelf: 'flex-end',
      fontFamily: Fonts.Medium,
    },
    label: {
      color: COLORS.TextColor,
      marginLeft: wp('2'),
      opacity: COLORS.scheme === 'dark' ? 0.5 : 0.3,
      letterSpacing: 0,
    },
    row: {
      justifyContent: 'center',
      alignSelf: 'center',
      marginTop: hp('2'),
      position: 'absolute',
      bottom: hp('6'),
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
    signUpTxt: {
      color: COLORS.Primary,
      marginLeft: wp('1'),
      fontFamily: Fonts.Medium,
    },
    googleTxt: {
      color: COLORS.TextColor,
      marginHorizontal: wp('4'),
      opacity: 0.8,
      fontFamily: Fonts.Medium,
    },
    innerContainer: {
      paddingHorizontal: wp('6'),
      flex: 1,
      paddingTop: hp('2.5'),
    },
    acntTxt: {
      color: COLORS.TextColor,
      fontFamily: Fonts.Light,
    },
    faceId: {
      width: 24,
      height: 24,
    },
    biometricTxt: {
      color: COLORS.TextColor,
      fontWeight: '300',
      left: wp('4'),
    },
    centerRow: {flexDirection: 'row', alignItems: 'center'},
    biometricRow: {
      paddingTop: hp('1'),
    },
  });

export default createStyles;
