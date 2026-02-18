import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';
import {isIOS} from '../../../utils/platformUtils/platformCheck';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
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
    image: {
      width: 70,
      height: 65,
      borderRadius: 7,
    },
    title: {
      fontFamily: Fonts.Medium,
      color: COLORS.scheme === 'dark' ? COLORS.White : '#262626',
    },

    time: {
      color: COLORS.Primary,
      fontFamily: Fonts.Medium,
      left: wp('1'),
    },

    participants: {
      color: COLORS.DarkGray,
      fontFamily: Fonts.Medium,
    },
    bookButton: {
      paddingVertical: hp('1.25'),
      paddingHorizontal: wp('5'),
      borderTopLeftRadius: 10,
      borderBottomRightRadius: 10,
      backgroundColor: COLORS.Primary,
      position: 'absolute',
      bottom: -1,
      right: -2,
    },
    bookText: {
      color: COLORS.White,
      fontFamily: Fonts.SemiBold,
    },
    infoContainer: {
      flex: 1,
      marginLeft: 12,
      justifyContent: 'space-around',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: isIOS ? 5 : 4,
    },
  });

export default createStyles;
