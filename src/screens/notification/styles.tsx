import {StyleSheet} from 'react-native';
import {hp, wp} from '../../utils/dimensions/dimensions';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: hp('1'),
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.Black : COLORS.GrayishWhite,
    },
    flatListContainer: {paddingHorizontal: 20},
    line: {
      height: COLORS.scheme === 'dark' ? 0.9 : 1.25,
      width: wp(90),
      marginVertical: hp(2.5),
      alignSelf: 'center',
      backgroundColor: COLORS.GrayWhite,
    },
  });

export default createStyles;
