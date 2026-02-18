import {View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import FastImage from 'react-native-fast-image';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {ButtonComp, ThemeWrapper} from '../../../components/Common';
import {navigate} from '../../../navigation/rootNavigation';

const Welcome = () => {
  const colors = useTheme();
  const styles = createStyles(colors);

  return (
    <ThemeWrapper>
      <SafeAreaView style={styles.container}>
        <FastImage
          source={getImage('splash', colors.scheme)}
          style={styles.logo}
          resizeMode={FastImage.resizeMode.contain}
        />
        <View style={styles.bottomContainer}>
          <ButtonComp btnName="Sign up" onPress={() => navigate('signUp')} />
          <ButtonComp
            btnName="Log in"
            styleBtn={styles.logInBtn}
            textColor={colors.Primary}
            onPress={() => navigate('logIn')}
          />
        </View>
      </SafeAreaView>
    </ThemeWrapper>
  );
};

export default Welcome;
