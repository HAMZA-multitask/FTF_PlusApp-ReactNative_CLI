import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    myZoneCard: {
      flexDirection: 'row',
      padding: hp(2),
      marginTop: hp(2),
      width: wp('90'),
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.SemiWhite : COLORS.White,
      gap: 15,
      alignItems: 'center',
      borderRadius: 8,
      ...COLORS.shadow,
      shadowOpacity: 0.1,
      elevation: COLORS.scheme === 'light' ? 6 : 0,
    },
    image: {height: 62, width: 62, borderRadius: 8},
  });

export default createStyles;
