import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    centeredView: {
      flex: 1,
      backgroundColor: COLORS.scheme === 'dark' ? '#a9a5a540' : '#a9a5a540',
      margin: 0,
    },
    modalView: {
      position: 'absolute',
      paddingHorizontal: 20,
      paddingBottom: hp('1.5'),
      width: wp('90'),
      height: hp('20'),
      backgroundColor: COLORS.scheme === 'dark' ? '#1F1D1D' : COLORS.White,
      borderRadius: 8,
      paddingTop: hp('1'),
      alignSelf: 'center',
      //   ...COLORS.shadow,
    },
    heading: {
      color: COLORS.TextColor,
      fontFamily: Fonts.SemiBold,
      marginVertical: hp('2'),
    },
    sessionTxt: {
      color: COLORS.TextColor,
    },
    button: {
      borderRadius: 8,
      alignSelf: 'flex-end',
      marginTop: hp(3),
      width: wp(25),
      height: hp(5),
    },
    absolute: {
      ...StyleSheet.absoluteFillObject,
    },
  });

export default createStyles;
