import {FlatList, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

import createStyles from './styles';
import {ThemeWrapper} from '../../components/Common';
import {useTheme} from '../../shared/theme';
import HomeHeader from '../../components/Home/header/header';
import {hp} from '../../utils/dimensions/dimensions';
import {isAndroid} from '../../utils/platformUtils/platformCheck';
import PostCard from '../../components/Home/postCard/post-card';
import CarouselCards from '../../components/Home/carasoul/carasoulCard/carasoulCard';

const Home = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  return (
    <ThemeWrapper style={styles.container}>
      <SafeAreaView>
        <View style={styles.background}>
          <View>
            {isAndroid && COLORS.scheme === 'light' && (
              <LinearGradient
                colors={['#0000002b', '#F9FAFBB2']}
                style={styles.androidShadow}
              />
            )}

            <HomeHeader />
          </View>
          <FlatList
            data={[{}, {}, {}]}
            ListHeaderComponent={<CarouselCards />}
            contentContainerStyle={{paddingBottom: 8}}
            style={{maxHeight: isAndroid ? hp('82') : hp('77')}}
            showsVerticalScrollIndicator={false}
            renderItem={() => <PostCard />}
          />
        </View>
      </SafeAreaView>
    </ThemeWrapper>
  );
};

export default Home;
