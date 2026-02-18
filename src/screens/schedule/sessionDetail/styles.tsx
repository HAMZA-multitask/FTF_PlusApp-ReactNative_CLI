import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {flex: 1, paddingTop: hp('1')},
    infoBox: {
      backgroundColor: COLORS.Primary10,
      borderRadius: 15,
      flexDirection: 'row',
      justifyContent: 'space-between',
      padding: 18,
      width: wp('85'),
      alignSelf: 'center',
      marginTop: hp('3.5'),
    },
    infoTitle: {
      fontFamily: Fonts.SemiBold,
      color: COLORS.TextColor,
    },
    infoItem: {
      alignItems: 'center',
    },
    subText: {
      fontFamily: Fonts.SemiBold,
      color: COLORS.DarkGray,
    },
    label: {
      fontFamily: Fonts.SemiBold,
      color: COLORS.Primary,
      marginTop: 6,
    },
    verticalDivider: {
      width: 1,
      height: '60%',
      backgroundColor: COLORS.Primary,
    },
    spaces: {
      backgroundColor: '#dadada40',
      padding: 10,
      borderRadius: 6,
      color: COLORS.TextColor,
      fontFamily: Fonts.SemiBold,
    },
    topContainer: {flex: 1},
    container1: {
      width: wp('85%'),
      marginTop: hp('2'),
      alignSelf: 'center',
    },
    label1: {
      color: COLORS.Primary,
      fontFamily: Fonts.SemiBold,
    },
    horizontalDivider: {
      backgroundColor: COLORS.DarkGray,
      width: wp('88%'),
      height: hp('0.03'),
      alignSelf: 'center',
      opacity: 0.5,
      marginVertical: hp('2'),
    },
    btn: {marginVertical: hp('1')},
    description: {
      fontFamily: Fonts.Regular,
      lineHeight: 18,
      color: COLORS.scheme === 'dark' ? COLORS.DarkGray : COLORS.DarkGray1,
    },
    label2: {
      fontFamily: Fonts.SemiBold,
      color: COLORS.TextColor,
      letterSpacing: -0.5,
      marginVertical: 20,
    },
  });

export default createStyles;
