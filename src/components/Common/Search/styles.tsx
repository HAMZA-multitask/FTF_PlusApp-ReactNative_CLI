import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {isIOS} from '../../../utils/platformUtils/platformCheck';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    container: {
      width: wp('85%'),
      borderWidth: 1,
      borderRadius: 8,
      borderColor: COLORS.scheme === 'dark' ? COLORS.Border : 'transparent',
      backgroundColor:
        COLORS.scheme === 'dark' ? 'transparent' : COLORS.AshGray,
      alignSelf: 'center',
      height: hp('6'),
      overflow: 'hidden',
      marginTop: hp('2'),
    },
    iconContainer: {
      backgroundColor: COLORS.Primary,
      height: hp('6'),
      justifyContent: 'center',
      paddingHorizontal: wp('3.5'),
      borderRadius: 8,
    },
    input: {
      width: wp('65'),
      paddingVertical: isIOS ? hp('2') : hp('1'),
      paddingHorizontal: wp('5'),
      fontSize: 14,
      fontFamily: Fonts.Medium,
      color: COLORS.PlaceHolder,
    },
  });

export default createStyles;
