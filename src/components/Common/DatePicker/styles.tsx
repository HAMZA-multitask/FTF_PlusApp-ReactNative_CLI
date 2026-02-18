import {StyleSheet} from 'react-native';
import {wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    modal: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: '#0000004d',
    },
    container: {
      backgroundColor: COLORS.White,
      padding: 20,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
    },
    cancelTxt: {
      alignSelf: 'flex-end',
      right: wp('6%'),
      color: COLORS.RoyalBlue,
      fontFamily: Fonts.Medium,
    },
  });

export default createStyles;
