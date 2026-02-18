import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    logo: {
      height: 42,
      width: 42,
    },
    row: {
      flexDirection: 'row',
      gap: 20,
    },
    icon: {
      height: 22,
      width: 22,
    },
    header: {
      paddingHorizontal: wp('6'),
      backgroundColor: COLORS.Background,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
      paddingBottom: hp('2'),
    },
  });

export default createStyles;
