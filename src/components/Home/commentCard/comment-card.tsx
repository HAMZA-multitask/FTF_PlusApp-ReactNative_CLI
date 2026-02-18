import {View} from 'react-native';
import FastImage from 'react-native-fast-image';

import createStyles from './styles';
import {useTheme, Fonts} from '../../../shared/theme';
import {HorizontalView} from '../../Common';
import {getImage} from '../../../assets/images/images';
import {Text12, Text14} from '../../Common/Text/Text';
import {FontAwesome} from '../../../shared/vectorIcons';

const CommentCard = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);

  return (
    <HorizontalView style={styles.commentContainer}>
      <FastImage
        style={styles.commenter}
        source={getImage('profile')}
        resizeMode={FastImage.resizeMode.contain}
      />
      <View>
        <Text14 textStyle={[styles.label, {fontFamily: Fonts.Bold}]}>
          Ereny_aeger01 {'  '}
          <Text14 textStyle={[styles.label]}>
            It Looks Very Refreshing ☺️
          </Text14>
        </Text14>
        <Text12 textStyle={styles.label1}>
          <FontAwesome name="heart-o" size={12} color={COLORS.DarkGray} />{' '}
          {'  '}・{'  '}12 h{'  '}・{'  '}3 likes{'  '}・{'  '}
          <Text12 onPress={() => {}}>Reply</Text12>
        </Text12>
      </View>
    </HorizontalView>
  );
};

export default CommentCard;
