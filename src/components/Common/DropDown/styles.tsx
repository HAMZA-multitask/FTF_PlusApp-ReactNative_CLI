import {StyleSheet} from 'react-native';
import {Fonts} from '../../../shared/theme';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {isIOS} from '../../../utils/platformUtils/platformCheck';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      position: 'relative',
      width: wp('90%'),
      alignSelf: 'center',
    },
    button: {
      paddingHorizontal: wp('5'),
      alignItems: 'center',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: COLORS.Border,
      backgroundColor:
        COLORS.scheme === 'dark' ? 'transparent' : COLORS.LightWhite,
      flexDirection: 'row',
      justifyContent: 'space-between',
      height: hp('6'),
      marginTop: hp('2'),
    },
    buttonDisabled: {
      borderColor: COLORS.Border,
    },
    buttonText: {
      fontSize: 14,
      color: COLORS.scheme === 'dark' ? COLORS.White : COLORS.DarkGray,
      flex: 1,
      fontFamily: Fonts.Medium,
    },
    placeholderText: {
      color: COLORS.DarkGray,
      fontFamily: Fonts.Medium,
    },
    dropdown: {
      ...(isIOS && {position: 'absolute', top: '100%'}),
      left: 0,
      right: 0,
      backgroundColor: COLORS.scheme === 'dark' ? COLORS.Black : COLORS.White,
      borderRadius: 8,
      borderWidth: 1,
      borderBottomWidth: 0,
      borderColor: COLORS.Border,
      marginTop: 5,
      maxHeight: 200,
      ...COLORS.shadow,
    },
    item: {
      padding: 17,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.Border,
    },
    itemText: {
      fontSize: 14,
      color: COLORS.scheme === 'dark' ? COLORS.White : COLORS.DarkGray,
      fontFamily: Fonts.Medium,
    },
    leftIcon: {
      width: 11,
      height: 11,
      marginRight: wp(3),
    },
  });

export default createStyles;
