import {ImageBackground, ImageSourcePropType, View} from 'react-native';

import Slider from './Slider';
import createStyles from './styles';
import {useTheme} from '../../../shared/theme';
import {ButtonComp} from '../../../components/Common';
import {onBoardData} from '../../../utils/constants/data/staticData';
import {navigate} from '../../../navigation/rootNavigation';
import {Text15, Text40} from '../../../components/Common/Text/Text';

type ImageCardProps = {
  item: {
    image: ImageSourcePropType;
    heading: string;
  };
  index: number;
  scrollToNext: (index: number) => void;
};

export const ImageCard: React.FC<ImageCardProps> = ({
  item,
  index,
  scrollToNext,
}) => {
  const styles = createStyles(useTheme());
  const onNextPress = () => {
    if (index === onBoardData.length - 1) {
      navigate('logIn');
    } else {
      scrollToNext(index + 1);
    }
  };
  return (
    <ImageBackground
      source={item.image}
      resizeMode="cover"
      imageStyle={{borderRadius: 22}}
      style={styles.bgImg}>
      <View style={styles.bottom}>
        <Text40 textStyle={styles.headingTxt}>{item.heading}</Text40>
        <Text15 textStyle={styles.subLabel}>
          Welcome to The Ultimate Exercise Library Plus, the ultimate resource
          for comprehensive exercise guidance!
        </Text15>
        <Slider currentIndex={index} />
        <ButtonComp
          btnName="Next"
          styleBtn={styles.btn}
          onPress={() => onNextPress()}
        />
      </View>
    </ImageBackground>
  );
};
