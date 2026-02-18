import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: wp('5'),
      paddingVertical: hp('1.5'),
    },
    logo: {
      width: 42,
      height: 45,
    },
    lock: {
      width: 174,
      height: 160,
      marginTop: hp('1'),
    },
    heading: {
      fontFamily: Fonts.SemiBold,
      color: COLORS.TextColor,
      marginTop: hp('4'),
    },
    subHeading: {
      color: COLORS.TextColor,
      textAlign: 'center',
      lineHeight: 22,
      marginVertical: hp('1.5'),
      letterSpacing: 0.29,
      fontFamily: Fonts.Light,
      marginHorizontal: wp('4'),
    },
    innerTxt: {
      opacity: 1,
      color: COLORS.TextColor,
      fontWeight: '700',
    },
    roundedTextInput: {
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      backgroundColor: COLORS.white,
      paddingHorizontal: wp('4'),
      paddingVertical: hp('1'),
      borderRadius: 12,
      borderWidth: 1,
      borderColor: COLORS.gray_300,
      borderBottomWidth: 1,
      fontSize: 18,
      color: COLORS.Primary,
    },
    timer: {
      color: COLORS.Error,
      fontWeight: '600',
      marginTop: hp('1.5'),
      marginBottom: hp('3'),
    },
    sendCode: {
      color: COLORS.TextColor,
      fontFamily: Fonts.Light,
      opacity: COLORS.scheme === 'dark' ? 0.8 : 0.3,
    },
    resendTxt: {
      color: COLORS.Primary,
      marginLeft: wp('1'),
      fontFamily: Fonts.Bold,
    },
    row: {
      justifyContent: 'center',
      alignSelf: 'center',
      position: 'absolute',
      bottom: hp('4'),
    },
    successCardContainer: {
      backgroundColor: COLORS.Background,
      width: wp('90'),
      alignSelf: 'center',
      borderRadius: 12,
      marginBottom: hp('6'),
    },
    close: {
      width: 40,
      height: 40,
    },
    closeContainer: {
      right: wp('-2'),
      top: hp('-2'),
      alignSelf: 'flex-end',
    },
    check: {
      width: 155,
      height: 80,
      alignSelf: 'center',
      marginTop: hp('-2'),
    },
    successCardHeading: {
      color: COLORS.TextColor,
      fontFamily: Fonts.Medium,
      alignSelf: 'center',
    },
    successCardLabel: {
      marginHorizontal: wp('4'),
      textAlign: 'center',
      lineHeight: 19,
      marginTop: hp('1'),
      color: COLORS.TextColor,
      opacity: 0.6,
      letterSpacing: 0.5,
    },
    btn: {
      width: wp('40'),
      height: hp('4'),
      marginVertical: hp('2'),
      borderRadius: 8,
    },
  });
export default createStyles;
