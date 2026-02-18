import {FlatList, View} from 'react-native';

import {trainingSessionData} from '../../../utils/constants/data/dummyData';
import Calendar from '../../Common/Calendar/Calendar';
import ClassesCard from '../classesCard/classes-card';
import EmptySchedule from '../emptyScheduleCard/emptySchedule-card';

const Classes = () => {
  return (
    <View style={{flex: 1}}>
      <Calendar />
      <FlatList
        showsVerticalScrollIndicator={false}
        data={trainingSessionData}
        keyExtractor={item => item.id}
        contentContainerStyle={{paddingTop: 10}}
        renderItem={({item}) => <ClassesCard item={item} />}
        ListFooterComponent={<View style={{height: 100}} />}
        ListEmptyComponent={<EmptySchedule />}
        scrollEnabled={trainingSessionData.length > 0}
      />
    </View>
  );
};

export default Classes;
