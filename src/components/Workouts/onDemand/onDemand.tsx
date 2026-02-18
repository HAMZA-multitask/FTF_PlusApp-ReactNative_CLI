import {FlatList, View} from 'react-native';

import createStyles from './styles';
import WorkoutCard from '../workOutCard/workout-card';

const OnDemand = () => {
  const styles = createStyles();
  return (
    <View style={styles.container}>
      <FlatList
        data={[{}, {}, {}, {}, {}, {}]}
        showsVerticalScrollIndicator={false}
        renderItem={() => <WorkoutCard />}
      />
      {/*TODO: will use this button in next workout screen */}
      {/* <ButtonComp
        btnName="Workout Timer"
        textColor={colors.Primary}
        styleTxt={{fontWeight: '600'}}
        styleBtn={{
          backgroundColor: colors.Primary10,
          marginTop: hp(2),
          position: 'absolute',
          bottom: hp(7),
        }}
      /> */}
    </View>
  );
};

export default OnDemand;
