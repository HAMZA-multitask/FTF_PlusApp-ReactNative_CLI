import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';

const createStyles = () =>
  StyleSheet.create({
    container: {marginHorizontal: wp(5), marginTop: hp(1), flex: 1},
  });

export default createStyles;
