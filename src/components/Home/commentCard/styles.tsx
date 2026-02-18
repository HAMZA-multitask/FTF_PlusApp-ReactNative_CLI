import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    commentCard: {
      justifyContent: 'flex-start',
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.SemiTransparent : COLORS.Grayish,
      width: wp('87'),
      alignSelf: 'center',
      borderRadius: 17,
      paddingHorizontal: wp('4'),
      paddingVertical: 2,
      marginVertical: hp('1.25'),
    },
    commenter: {
      width: 46,
      height: 46,
      borderRadius: 20,
    },
    label: {
      color: COLORS.TextColor,
      fontFamily: Fonts.Medium,
      maxWidth: wp('75'),
    },
    commentContainer: {
      width: wp('90'),
      justifyContent: 'flex-start',
      columnGap: '5%',
      marginTop: hp('2.5'),
    },
    label1: {
      color: COLORS.scheme === 'dark' ? COLORS.White : COLORS.Smoke,
      marginTop: hp('0.5'),
      letterSpacing: 1,
    },
  });

export default createStyles;
