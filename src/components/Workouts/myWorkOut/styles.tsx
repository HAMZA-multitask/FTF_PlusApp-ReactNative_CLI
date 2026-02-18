import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {marginHorizontal: wp(5), marginTop: hp(1), flex: 1},
    card: {
      flexDirection: 'row',
      borderRadius: 12,
      paddingHorizontal: wp('2'),
      paddingVertical: hp('1.2'),
      marginVertical: 3.5,
      marginHorizontal: wp('5%'),
      alignItems: 'center',
      borderWidth: 2,
      borderColor: COLORS.scheme === 'dark' ? 'transparent' : COLORS.shadowGray,
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.SemiWhite : 'transparent',
    },
    stopWatchIcon: {height: 16, width: 16},
    dateTxt: {
      fontWeight: '500',
      color: COLORS.Primary,
      marginLeft: wp(1),
    },
    myZoneCard: {
      flexDirection: 'row',
      padding: hp(2),
      marginTop: hp(2),
      width: wp('90'),
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.SemiWhite : COLORS.White,
      gap: 15,
      alignItems: 'center',
      borderRadius: 8,
      ...COLORS.shadow,
      shadowOpacity: 0.1,
      elevation: COLORS.scheme === 'light' ? 6 : 0,
    },
    heading: {
      color: COLORS.TextColor,
      fontFamily: Fonts.SemiBold,
    },
    soloTxt: {
      fontWeight: '600',
      color: COLORS.scheme === 'light' ? COLORS.Black : COLORS.White,
    },
    descriptionTxt: {
      fontWeight: '400',
      color: COLORS.scheme === 'light' ? COLORS.DarkGray1 : COLORS.DarkGray,
      marginTop: hp(2),
    },
    rxBtn: {
      width: wp(25),
      height: hp(5),
      borderRadius: 8,
      alignSelf: 'flex-end',
    },
    lockStageIcon: {height: 45, width: 45},
  });

export default createStyles;
