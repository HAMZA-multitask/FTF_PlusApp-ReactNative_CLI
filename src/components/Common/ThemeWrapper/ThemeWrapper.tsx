import React from 'react';
import {StyleSheet, View} from 'react-native';

import {ImageStyle} from 'react-native-fast-image';
import {useTheme} from '../../../shared/theme';

interface ThemeWrapperProps {
  children: React.ReactNode;
  style?: ImageStyle;
}

const ThemeWrapper: React.FC<ThemeWrapperProps> = ({children, style}) => {
  const colors = useTheme();

  // if (Array.isArray(colors.Background)) {
  //   return (
  //     <FastImage
  //       resizeMode={FastImage.resizeMode.stretch}
  //       source={getImage('gradientBg')}
  //       style={[{flex: 1}, style]}>
  //       {children}
  //     </FastImage>
  //   );
  // }

  return <View style={[styles(colors).container, style]}>{children}</View>;
};

const styles = (colors: any) =>
  StyleSheet.create({
    container: {flex: 1, backgroundColor: colors.Background},
  });

export default ThemeWrapper;
