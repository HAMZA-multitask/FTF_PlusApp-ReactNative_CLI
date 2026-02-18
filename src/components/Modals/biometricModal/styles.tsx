import {StyleSheet} from 'react-native';
import {hp, wp} from '../../../utils/dimensions/dimensions';
import {Fonts} from '../../../shared/theme';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    centeredView: {
      flex: 1,
      margin: 0,
      backgroundColor: COLORS.ModalBackground,
    },
    modalView: {
      position: 'absolute',
      paddingVertical: 20,
      paddingHorizontal: 30,
      width: wp('100'),
      backgroundColor: COLORS.scheme === 'dark' ? '#1F1D1D' : COLORS.White,
      borderTopLeftRadius: 25,
      borderTopRightRadius: 25,
      alignSelf: 'center',
      alignItems: 'center',
      ...COLORS.shadow,
      bottom: 0,
    },
    toggleContainer: {
      flexDirection: 'row',
      marginBottom: hp(3),
      padding: 4,
      width: '100%',
      gap: 20,
    },
    activeToggleButton: {
      backgroundColor:
        COLORS.scheme === 'dark' ? COLORS.Primary10 : COLORS.PrimaryLightest,
    },
    inactiveToggleButton: {
      backgroundColor: COLORS.scheme === 'dark' ? '#1F1D1D' : 'transparent',
      borderWidth: 1,
      borderColor: COLORS.Border,
    },

    activeToggleText: {
      color: COLORS.Primary,
    },
    inactiveToggleText: {
      color: COLORS.scheme === 'dark' ? '#CCCCCC' : '#333333',
    },
    toggleButton: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: hp(1.2),
      borderRadius: 10,
    },
    toggleButtonInactive: {
      backgroundColor: 'transparent',
    },
    toggleText: {
      color: COLORS.TextColor,
      fontFamily: Fonts.SemiBold,
    },
    toggleTextInactive: {
      color: COLORS.scheme === 'dark' ? '#AAAAAA' : '#888888',
    },
    heading: {
      color: COLORS.TextColor,
      fontFamily: Fonts.SemiBold,
      marginBottom: hp(1),
      textAlign: 'center',
    },
    descriptionText: {
      color: COLORS.TextColor,
      opacity: 0.8,
      textAlign: 'center',
      marginBottom: hp(3),
    },
    instructionText: {
      color: COLORS.TextColor,
      fontFamily: Fonts.Bold,
      textAlign: 'center',
      marginBottom: hp(3),
    },
    cancelText: {
      color: COLORS.DarkGray,
      fontFamily: Fonts.Medium,
      paddingVertical: hp(1.5),
    },
    sadEmoji: {
      width: 20,
      height: 20,
      marginBottom: hp('1'),
    },
  });

export default createStyles;
