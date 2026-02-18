import {StyleSheet} from 'react-native';
import {hp, wp, S_Height} from '../../../utils/dimensions/dimensions';
import {isIOS} from '../../../utils/platformUtils/platformCheck';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingLeft: wp('8'),
      paddingRight: wp('4'),
      paddingVertical: isIOS ? hp('1.5') : hp('2'),
    },
    logo: {
      width: 45,
      height: 45,
    },
    skip: {
      color: COLORS.BluishGray,
      right: 8,
    },
    bgImg: {
      width: wp('86%'),
      height: S_Height * 0.8,
      marginTop: hp('1'),
      marginRight: wp('2'),
      marginLeft: wp('0.5'),
    },
    bottom: {
      position: 'absolute',
      bottom: 0,
      padding: wp('5'),
    },
    headingTxt: {
      color: COLORS.White,
      fontWeight: '700',
    },
    subLabel: {
      color: COLORS.White,
      lineHeight: 19,
      maxWidth: wp('65'),
      letterSpacing: 0,
      marginTop: hp('2'),
    },
    btn: {
      width: wp('37'),
      height: hp('5.5'),
      borderRadius: 8,
      borderColor: COLORS.White,
      borderWidth: 1,
      marginTop: hp('1'),
      marginLeft: wp('7'),
    },
  });

export default createStyles;
