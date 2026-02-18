import {Image, View} from 'react-native';
import {useTheme} from '../../../shared/theme';

import createStyles from './styles';
import {getImage} from '../../../assets/images/images';
import {Text13, Text14} from '../../Common/Text/Text';

const EmptySchedule = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  const imgTintColor = COLORS.scheme === 'dark' ? COLORS.White : COLORS.Primary;

  return (
    <View style={styles.EmptyCard}>
      <View style={styles.calendarView}>
        <Image
          source={getImage('calendar')}
          style={styles.calendarImg}
          tintColor={imgTintColor}
        />
      </View>
      <Text14 textStyle={styles.emptyLabel}>
        No available sessions for this date
      </Text14>
      <Text13 textStyle={styles.emptyLabel1}>Try a different day</Text13>
    </View>
  );
};
export default EmptySchedule;
