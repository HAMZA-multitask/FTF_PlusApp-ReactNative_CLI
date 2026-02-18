import {StyleSheet} from 'react-native';

const createStyles = (COLORS: any) =>
  StyleSheet.create({
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
    },
    backgroundBlur: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      backgroundColor: COLORS.ModalBackground,
    },
  });

export default createStyles;
