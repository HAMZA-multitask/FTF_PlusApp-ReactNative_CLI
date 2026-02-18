import FastImage from 'react-native-fast-image';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {HorizontalView} from '../../Common';
import {getImage} from '../../../assets/images/images';
import {Text16} from '../../Common/Text/Text';
import {wp} from '../../../utils/dimensions/dimensions';
import {Feather} from '../../../shared/vectorIcons';

const WorkoutCard = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);

  return (
    <HorizontalView style={styles.myZoneCard}>
      <HorizontalView>
        <FastImage
          style={styles.image}
          source={getImage('post')}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text16 textStyle={{marginLeft: wp(3)}}>3 X 10 Workout</Text16>
      </HorizontalView>
      <Feather name="chevron-right" color={COLORS.Black} size={20} />
    </HorizontalView>
  );
};

export default WorkoutCard;
