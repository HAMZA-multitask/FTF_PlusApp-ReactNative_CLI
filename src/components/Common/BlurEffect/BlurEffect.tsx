import React, {ReactNode} from 'react';
import {View} from 'react-native';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';

type BlurEffectViewProps = {
  children: ReactNode;
};

const BlurEffectView: React.FC<BlurEffectViewProps> = ({children}) => {
  const colors = useTheme();
  const styles = createStyles(colors);
  return (
    <View style={styles.overlay}>
      <View style={styles.backgroundBlur} />
      {children}
    </View>
  );
};

export default BlurEffectView;
