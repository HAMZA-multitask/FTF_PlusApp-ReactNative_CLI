import {StyleSheet} from 'react-native';
import {wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    calendarImg: {
      width: 25,
      height: 25,
    },
    calendarView: {
      padding: wp('2'),
      borderRadius: 12,
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.SemiWhite : COLORS.White,
    },
    EmptyCard: {
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.SemiWhite : COLORS.Primary10,
      width: wp('88%'),
      alignSelf: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 15,
      paddingBottom: 20,
      borderRadius: 10,
      top: '50%',
    },
    emptyLabel: {
      color: COLORS.TextColor,
      fontFamily: Fonts.Medium,
      marginTop: '3%',
      letterSpacing: 0.5,
    },
    emptyLabel1: {
      fontFamily: Fonts.Medium,
      color: COLORS.DarkGray,
      marginTop: '1%',
    },
  });

export default createStyles;
