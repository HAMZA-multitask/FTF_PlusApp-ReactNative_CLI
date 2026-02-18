import {View} from 'react-native';
import FastImage from 'react-native-fast-image';

import createStyles from './styles';
import {HorizontalView} from '../../Common';
import {getImage} from '../../../assets/images/images';
import {useTheme} from '../../../shared/theme';
import {navigate} from '../../../navigation/rootNavigation';
import {Feather, Fontisto} from '../../../shared/vectorIcons';

const HomeHeader = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  return (
    <HorizontalView style={styles.header}>
      <FastImage
        source={getImage('logo', COLORS.scheme)}
        style={styles.logo}
        resizeMode={FastImage.resizeMode.contain}
      />
      <View style={styles.row}>
        <Fontisto
          name="bell"
          size={22}
          color={COLORS.TextColor}
          onPress={() => navigate('notifications')}
        />

        <Feather name="menu" size={22} color={COLORS.TextColor} />
      </View>
    </HorizontalView>
  );
};

export default HomeHeader;
