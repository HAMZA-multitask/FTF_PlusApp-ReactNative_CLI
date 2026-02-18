import {StyleSheet} from 'react-native';
import {hp} from '../../utils/dimensions/dimensions';
import {Fonts} from '../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {flex: 1, paddingTop: hp('1')},
    heading: {
      color: COLORS.TextColor,
      fontFamily: Fonts.SemiBold,
      alignSelf: 'center',
    },
  });

export default createStyles;
