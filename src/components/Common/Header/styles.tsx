import {StyleSheet} from 'react-native';
import {wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: wp('5'),
      alignItems: 'center',
    },
    leftIcon: {
      width: 28,
      height: 27,
      borderRadius: 10,
      borderColor: COLORS.Primary,
      borderWidth: 0.5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    label: {
      fontFamily: Fonts.SemiBold,
      color: COLORS.TextColor,
      letterSpacing: -0.4,
    },
    rightIcon: {
      width: 91,
      height: 25,
      borderRadius: 6,
    },
  });

export default createStyles;
