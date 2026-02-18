import React, {useRef, useState} from 'react';
import {
  FlatList,
  View,
  StyleSheet,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import NutritionHydrationCard from '../nutritionHydrationCard/nutritionHydrationCard';
import MepProgressCard from '../mepProgressCard/mepProgressCard';
import CrewCard from '../crewCard/crewCard';
import {W_WIDTH} from '../../../../utils/dimensions/dimensions';

const CarouselCards = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const data = [
    {key: 'nutrition', component: <NutritionHydrationCard />},
    {key: 'mep', component: <MepProgressCard />},
    {key: 'crew', component: <CrewCard />},
  ];

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / W_WIDTH);
    setActiveIndex(index);
  };

  return (
    <View>
      <FlatList
        ref={flatListRef}
        data={data}
        horizontal
        pagingEnabled
        onScroll={handleScroll}
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.key}
        renderItem={({item}) => (
          <View style={{width: W_WIDTH}}>{item.component}</View>
        )}
      />

      <View style={styles.dotsContainer}>
        {data.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, activeIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 4,
  },
  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: '#D3EDEC',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#18BCB4',
  },
});

export default CarouselCards;
