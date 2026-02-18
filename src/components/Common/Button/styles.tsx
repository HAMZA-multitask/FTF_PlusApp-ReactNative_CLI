import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    btn: {
      width: wp('90'),
      height: hp('6%'),
      backgroundColor: COLORS.Primary,
      borderRadius: 12,
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    btnTxt: {
      fontFamily: Fonts.Bold,
      color: COLORS.White,
    },
  });

export default createStyles;
