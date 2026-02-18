import React, {ReactNode} from 'react';
import {TouchableOpacity} from 'react-native';
import FastImage from 'react-native-fast-image';

import createStyles from './styles';
import HorizontalView from '../HorizontalView/HorizontalView';
import {useTheme} from '../../../shared/theme';
import {Feather} from '../../../shared/vectorIcons';
import {GoBack} from '../../../navigation/rootNavigation';
import {getImage} from '../../../assets/images/images';
import {Text18} from '../Text/Text';

type HeaderProps = {
  rightContent?: ReactNode;
  label: string;
};

const Header: React.FC<HeaderProps> = ({rightContent, label}) => {
  const colors = useTheme();
  const styles = createStyles(colors);

  return (
    <HorizontalView style={styles.container}>
      <TouchableOpacity style={styles.leftIcon} onPress={GoBack}>
        <Feather name="chevron-left" color={colors.Primary} size={20} />
      </TouchableOpacity>
      <Text18 textStyle={styles.label}>{label}</Text18>
      {rightContent ? (
        rightContent
      ) : (
        <TouchableOpacity onPress={() => GoBack()}>
          <FastImage source={getImage('manage')} style={styles.rightIcon} />
        </TouchableOpacity>
      )}
    </HorizontalView>
  );
};

export default Header;
