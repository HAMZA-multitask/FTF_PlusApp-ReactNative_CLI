import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    centeredView: {
      flex: 1,
      margin: 0,
      backgroundColor: COLORS.ModalBackground,
    },
    modalView: {
      paddingTop: 25,
      paddingBottom: 45,
      paddingHorizontal: 30,
      width: wp('90'),
      backgroundColor: COLORS.scheme === 'dark' ? '#1F1D1D' : COLORS.White,
      borderRadius: 25,
      alignSelf: 'center',
      alignItems: 'center',
      ...COLORS.shadow,
      borderColor: COLORS.Border,
      borderWidth: 1,
    },
    close: {
      width: 40,
      height: 40,
    },
    closeContainer: {
      right: wp('-2'),
      top: hp('-2'),
      alignSelf: 'flex-end',
      position: 'absolute',
    },
    emailImg: {
      width: 60,
      height: 52,
    },
    heading: {
      fontFamily: Fonts.SemiBold,
      color: COLORS.TextColor,
      marginVertical: hp('1.5'),
    },
    subHeading: {
      color: COLORS.TextColor,
      fontWeight: '400',
      letterSpacing: 1,
      lineHeight: 20,
      textAlign: 'center',
    },
    btn: {
      width: wp('45'),
      height: hp('5'),
      marginVertical: hp('2.5'),
      borderRadius: 10,
    },
    label: {
      color: COLORS.Primary,
      fontFamily: Fonts.SemiBold,
    },
  });

export default createStyles;
