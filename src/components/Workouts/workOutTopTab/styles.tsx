import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (colors: any) =>
  StyleSheet.create({
    tabBar: {
      flexDirection: 'row',
      backgroundColor: colors.scheme === 'dark' ? 'transparent' : colors.White,
      width: wp('90%'),
      alignSelf: 'center',
      borderRadius: 10,
      marginTop: hp('3.5'),
      borderWidth: colors.scheme === 'dark' ? 0.17 : 2,
      borderColor: colors.shadowGray,
      zIndex: 1,
    },
    tabItem: {
      flex: 1.2,
      paddingVertical: 12,
      alignItems: 'center',
      borderRadius: 10,
      marginHorizontal: 4,
      marginVertical: 3,
    },
    tabText: {
      fontFamily: Fonts.SemiBold,
    },
    container: {flex: 1, marginTop: hp('2')},
  });

export default createStyles;
