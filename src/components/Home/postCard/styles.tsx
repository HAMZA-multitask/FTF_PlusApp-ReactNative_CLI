import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    post: {
      width: wp('85'),
      height: 235,
      borderRadius: 10,
      alignSelf: 'center',
      marginTop: 10,
    },
    postBtn: {
      flexDirection: 'row',
      height: hp('4.8'),
      gap: 15,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 26,
    },
    postBtnTxt: {
      color: COLORS.TextColor,
      fontFamily: Fonts.Medium,
    },
    postBtnView: {
      marginTop: hp('0.5'),
      justifyContent: 'flex-start',
    },
    label: {
      color: COLORS.scheme === 'dark' ? COLORS.White : COLORS.LightBlack,
      letterSpacing: 1,
      marginVertical: hp('1.5'),
      lineHeight: 23,
      fontWeight: '400',
    },
    label1: {
      fontFamily: Fonts.Bold,
      color: COLORS.scheme === 'dark' ? COLORS.Primary : COLORS.Black,
    },
    input: {
      width: wp('65'),
      paddingVertical: hp('2'),
      paddingHorizontal: wp('4'),
      fontSize: 12,
      fontFamily: Fonts.Regular,
      color: COLORS.TextColor,
      letterSpacing: 1,
    },
    profile: {
      height: 25,
      width: 25,
      borderRadius: 10,
    },
    commentCard: {
      justifyContent: 'flex-start',
      backgroundColor: COLORS.scheme === 'dark' ? 'transparent' : '#F3F5F8',
      width: wp('84'),
      alignSelf: 'center',
      borderRadius: 10,
      paddingHorizontal: wp('6'),
      paddingVertical: 2,
      marginTop: hp('2.5'),
      borderWidth: 1,
      borderColor: COLORS.Border,
    },
    container: {
      marginTop: hp('1'),
      width: wp('90'),
      alignSelf: 'center',
      borderWidth: 1,
      borderColor: COLORS.Border,
      borderRadius: 20,
      padding: 14,
    },
    profileImg: {
      width: 45,
      height: 45,
    },
    name: {
      fontFamily: Fonts.Medium,
      color: COLORS.TextColor,
      marginBottom: hp('0.5'),
    },
    location: {
      color: COLORS.scheme === 'dark' ? COLORS.White : COLORS.DarkGray,
      letterSpacing: 1.5,
    },
    userProfiles: {
      width: 29,
      height: 29,
      borderRadius: 29,
      borderWidth: 3,
      borderColor: COLORS.scheme === 'dark' ? COLORS.Black : COLORS.White,
    },
    label2: {marginLeft: wp('2'), color: COLORS.TextColor},
  });

export default createStyles;
