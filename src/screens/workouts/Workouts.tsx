import {SafeAreaView} from 'react-native-safe-area-context';

import {ThemeWrapper} from '../../components/Common';
import {useTheme} from '../../shared/theme';
import createStyles from './styles';
import WorkoutTopTabs from '../../components/Workouts/workOutTopTab/workoutTopTab';
import {Text18} from '../../components/Common/Text/Text';

const Workouts = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  return (
    <ThemeWrapper style={styles.container}>
      <SafeAreaView style={{flex: 1}}>
        <Text18 textStyle={styles.heading}>WorkoutTopTabs</Text18>
        <WorkoutTopTabs />
      </SafeAreaView>
    </ThemeWrapper>
  );
};

export default Workouts;
