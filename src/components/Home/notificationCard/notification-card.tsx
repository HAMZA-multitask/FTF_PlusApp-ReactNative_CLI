import {View} from 'react-native';
import FastImage from 'react-native-fast-image';

import createStyles from './styles';
import {useTheme, Fonts} from '../../../shared/theme';
import {HorizontalView} from '../../Common';
import {getImage} from '../../../assets/images/images';
import {Text12, Text14} from '../../Common/Text/Text';
import {wp} from '../../../utils/dimensions/dimensions';

const NotificationCard = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);

  return (
    <HorizontalView style={styles.card}>
      <FastImage style={styles.profileImg} source={getImage('profile')} />
      <View style={{maxWidth: wp('50')}}>
        <Text14 textStyle={[styles.label, {color: COLORS.Primary}]}>
          @Ereny_aeger01{'  '}
          <Text14
            textStyle={[
              styles.label,
              {opacity: 0.8, fontFamily: Fonts.Medium},
            ]}>
            Likes your picture ❤️ on @Jack
          </Text14>
        </Text14>
        <Text12 textStyle={styles.label1}>12 h</Text12>
      </View>
      <FastImage style={styles.postImg} source={getImage('post')} />
    </HorizontalView>
  );
};

export default NotificationCard;
