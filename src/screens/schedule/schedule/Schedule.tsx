import {SafeAreaView} from 'react-native-safe-area-context';

import createStyles from './styles';
import {Header, ThemeWrapper} from '../../../components/Common';
import ScheduleTopTabs from '../../../components/Schedule/scheduleTopTab/scheduletopTab';

const Schedule = () => {
  const styles = createStyles();
  return (
    <ThemeWrapper style={styles.container}>
      <SafeAreaView style={{flex: 1}}>
        <Header label="Personal Training" />
        <ScheduleTopTabs />
      </SafeAreaView>
    </ThemeWrapper>
  );
};

export default Schedule;
