import {StyleSheet} from 'react-native';
import {hp} from '../../../utils/dimensions/dimensions';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {flex: 1, justifyContent: 'center', alignItems: 'center'},
    logInBtn: {
      marginTop: hp('1.5'),
      backgroundColor: 'transparent',
      borderColor: COLORS.Primary,
      borderWidth: 1,
    },
    logo: {
      width: 288,
      height: 116,
      marginBottom: hp('5'),
    },
    bottomContainer: {
      position: 'absolute',
      bottom: hp('4'),
    },
  });
export default createStyles;
