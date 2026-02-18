import {StyleSheet} from 'react-native';
import {hp} from '../../utils/dimensions/dimensions';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: hp('1'),
      backgroundColor: COLORS.Background,
    },
    background: {
      backgroundColor:
        COLORS.scheme === 'dark' ? '#232121' : COLORS.GrayishWhite,
    },
    topContainer: {
      paddingBottom: hp('2'),
      backgroundColor: COLORS.scheme === 'light' ? COLORS.White : 'transparent',
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
      ...COLORS.shadow,
      shadowOpacity: 0.04,
      elevation: 0,
      shadowOffset: {width: 0, height: 4},
    },
    androidShadow: {
      position: 'absolute',
      bottom: -10,
      left: 0,
      right: 0,
      height: 50,
    },
  });

export default createStyles;
