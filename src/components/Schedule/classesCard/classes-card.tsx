import {TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';

import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {navigate} from '../../../navigation/rootNavigation';
import {Text10, Text12, Text15} from '../../Common/Text/Text';

const ClassesCard = ({item}: {item: any}) => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  return (
    <View style={[styles.card]}>
      <FastImage source={{uri: item.image}} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text15 textStyle={[styles.title]}>{item.title}</Text15>
        <View style={styles.row}>
          <FastImage
            source={getImage('clock')}
            style={{width: 12, height: 14}}
          />
          <Text12 textStyle={[styles.time]}> {item.time}</Text12>
          <Text12 textStyle={[styles.time, {color: COLORS.DarkGray}]}>
            {'  '}({item.duration})
          </Text12>
        </View>
        <Text12 textStyle={styles.participants}>{item.participants}</Text12>
      </View>
      <TouchableOpacity
        style={[styles.bookButton]}
        onPress={() => navigate('SessionDetail')}>
        <Text10 textStyle={styles.bookText}>Book</Text10>
      </TouchableOpacity>
    </View>
  );
};
export default ClassesCard;
