import React from 'react';
import {View, StyleSheet, ViewStyle, StyleProp} from 'react-native';
import {useTheme} from '../../../shared/theme';
import {hp, wp} from '../../../utils/dimensions/dimensions';

interface LineViewProps {
  style?: StyleProp<ViewStyle>;
}

const LineView: React.FC<LineViewProps> = ({style}) => {
  const COLORS = useTheme();

  return (
    <View
      style={[
        styles.line1,
        {
          backgroundColor:
            COLORS.scheme === 'dark' ? COLORS.lightSmoke : COLORS.GrayWhite,
        },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  line1: {
    height: 1.25,
    width: wp(90),
    marginVertical: hp(2),
    alignSelf: 'center',
  },
});

export default LineView;
