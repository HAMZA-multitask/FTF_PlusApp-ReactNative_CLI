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
    profileImg: {
      width: 45,
      height: 45,
      borderRadius: 19,
    },
    label: {
      color: COLORS.TextColor,
      fontFamily: Fonts.Bold,
    },
    card: {
      width: wp('90'),
      justifyContent: 'flex-start',
      columnGap: '5%',
      marginBottom: hp('2.5'),
    },
    label1: {
      color: COLORS.scheme === 'dark' ? COLORS.DarkGray : COLORS.Smoke,
      marginTop: hp('0.8'),
      letterSpacing: 1,
    },
    postImg: {
      width: 75,
      height: 55,
      borderRadius: 6,
    },
  });

export default createStyles;
