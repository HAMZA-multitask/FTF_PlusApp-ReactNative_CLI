import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    centeredView: {
      flex: 1,
      backgroundColor: COLORS.ModalBackground,
      margin: 0,
    },
    modalView: {
      position: 'absolute',
      paddingHorizontal: 20,
      paddingBottom: hp('1.5'),
      width: wp('100'),
      height: hp('47'),
      bottom: 0,
      backgroundColor: COLORS.scheme === 'dark' ? '#1F1D1D' : COLORS.White,
      borderTopRightRadius: 12,
      borderTopLeftRadius: 12,
      alignItems: 'center',
      //   ...COLORS.shadow,
    },
    heading: {
      color: COLORS.TextColor,
      fontFamily: Fonts.SemiBold,
      marginVertical: hp('2'),
    },
    line1: {
      height: 1,
      width: wp('90%'),
      alignSelf: 'center',
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.GrayWhite : COLORS.GrayWhite,
    },
    line: {
      height: hp('2.3'),
      width: wp('0.15%'),
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.White : COLORS.DarkGray,
      marginRight: wp('3'),
    },
    inputContiner: {
      justifyContent: 'flex-start',
      backgroundColor: COLORS.scheme === 'dark' ? 'transparent' : '#F3F5F8',
      width: wp('88'),
      alignSelf: 'center',
      borderRadius: 10,
      paddingHorizontal: wp('6'),
      paddingVertical: 2,
      marginTop: hp('2.5'),
      borderWidth: 1,
      borderColor: COLORS.Border,
    },
    input: {
      width: wp('65'),
      paddingVertical: hp('2'),
      paddingHorizontal: wp('4'),
      fontSize: 12,
      fontFamily: Fonts.Regular,
      color: COLORS.TextColor,
      letterSpacing: 1,
    },
    profile: {
      height: 25,
      width: 25,
      borderRadius: 10,
    },
    indicator: {
      width: wp('12'),
      height: hp('0.2'),
      marginVertical: hp(1),
      backgroundColor: COLORS.DarkGray,
    },
  });

export default createStyles;
