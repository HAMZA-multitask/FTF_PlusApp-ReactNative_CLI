import React, {useRef, useState} from 'react';
import {FlatList} from 'react-native';
import FastImage from 'react-native-fast-image';
import {SafeAreaView} from 'react-native-safe-area-context';

import createStyles from './styles';
import {ImageCard} from './ImageCard';
import {HorizontalView, ThemeWrapper} from '../../../components/Common';
import {useTheme} from '../../../shared/theme';
import {getImage} from '../../../assets/images/images';
import {onBoardData} from '../../../utils/constants/data/staticData';
import {navigate} from '../../../navigation/rootNavigation';
import {Text12} from '../../../components/Common/Text/Text';

const OnBoarding = () => {
  const flatListRef = useRef<FlatList<any>>(null);
  const styles = createStyles(useTheme());
  const [_, setCurrentIndex] = useState(0);

  const scrollToNext = (index: number) => {
    flatListRef.current?.scrollToIndex({index, animated: true});
    setCurrentIndex(index);
  };

  return (
    <ThemeWrapper style={styles.container}>
      <SafeAreaView>
        <HorizontalView>
          <FastImage
            source={getImage('logo')}
            style={styles.logo}
            resizeMode={FastImage.resizeMode.contain}
          />
          <Text12 textStyle={styles.skip} onPress={() => navigate('logIn')}>
            Skip
          </Text12>
        </HorizontalView>
        <FlatList
          ref={flatListRef}
          data={onBoardData}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          initialNumToRender={1}
          maxToRenderPerBatch={1}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({item, index}) => (
            <ImageCard item={item} index={index} scrollToNext={scrollToNext} />
          )}
        />
      </SafeAreaView>
    </ThemeWrapper>
  );
};

export default OnBoarding;
