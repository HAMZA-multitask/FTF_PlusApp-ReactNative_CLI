import {StyleSheet} from 'react-native';
import {Fonts} from '../../../shared/theme';
import {isIOS} from '../../../utils/platformUtils/platformCheck';

const createStyles = (COLORS: any, DATE_ITEM_WIDTH: number) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: 16,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    monthNavigation: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    navButton: {
      padding: 5,
    },
    month: {
      fontFamily: Fonts.SemiBold,
      color: COLORS.scheme === 'dark' ? COLORS.White : COLORS.DarkBlue,
      marginHorizontal: 10,
    },
    today: {
      color: COLORS.scheme === 'dark' ? COLORS.White : COLORS.Black,
      opacity: COLORS.scheme === 'dark' ? 1 : 0.6,
      fontFamily: Fonts.Medium,
    },
    scrollViewContent: {
      paddingVertical: 10,
      paddingHorizontal: 5,
    },
    dateItem: {
      width: isIOS ? DATE_ITEM_WIDTH : DATE_ITEM_WIDTH - 5,
      height: isIOS ? DATE_ITEM_WIDTH : DATE_ITEM_WIDTH - 5,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 5,
      borderRadius: 14,
      borderWidth: COLORS.scheme === 'dark' ? 1.5 : 1.9,
    },
    unselectedDateItem: {
      backgroundColor: COLORS.scheme === 'dark' ? 'transparent' : COLORS.White,
      borderColor: COLORS.scheme === 'dark' ? '#ffffff59' : COLORS.shadowGray,
    },
    selectedDateItem: {
      backgroundColor: COLORS.Primary,
      borderColor: COLORS.Primary,
    },
    dayNumber: {
      fontFamily: Fonts.SemiBold,
      color: COLORS.scheme === 'dark' ? COLORS.White : COLORS.DarkBlue,
    },
    weekday: {
      color: COLORS.TextColor,
      opacity: COLORS.scheme === 'dark' ? 1 : 0.6,
      fontFamily: Fonts.Medium,
      letterSpacing: 1,
      marginTop: 2,
    },
    selectedDayText: {
      color: COLORS.White,
      opacity: 1,
    },
  });

export default createStyles;
