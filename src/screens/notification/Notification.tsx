import {SafeAreaView} from 'react-native-safe-area-context';
import {FlatList, View} from 'react-native';

import createStyles from './styles';
import {Header, LineView, ThemeWrapper} from '../../components/Common';
import NotificationCard from '../../components/Home/notificationCard/notification-card';
import {useTheme} from '../../shared/theme';
const Notifications = () => {
  const COLORS = useTheme();
  const styles = createStyles(COLORS);
  return (
    <ThemeWrapper style={styles.container}>
      <SafeAreaView style={{flex: 1}}>
        <Header label="Notifications(200)" rightContent={<View />} />
        <LineView style={styles.line} />
        <FlatList
          data={[{}, {}, {}]}
          renderItem={({}) => <NotificationCard />}
          contentContainerStyle={styles.flatListContainer}
        />
      </SafeAreaView>
    </ThemeWrapper>
  );
};

export default Notifications;
