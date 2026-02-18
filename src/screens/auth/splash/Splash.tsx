import FastImage from 'react-native-fast-image';
import {ImageBackground} from 'react-native';

import styles from './styles';
import {getImage} from '../../../assets/images/images';
import {useTheme} from '../../../shared/theme';

const Splash = () => {
  const color = useTheme();
  return (
    <ImageBackground
      source={getImage(color.scheme === 'dark' ? 'gradientBg' : 'splashBg')}
      style={styles.container}
      resizeMode="stretch">
      <FastImage
        source={getImage('logo', color.scheme)}
        style={styles.logo}
        resizeMode="contain"
      />
      <FastImage
        source={getImage('splash', color.scheme)}
        style={styles.logo1}
        resizeMode={FastImage.resizeMode.contain}
      />
    </ImageBackground>
  );
};

export default Splash;
