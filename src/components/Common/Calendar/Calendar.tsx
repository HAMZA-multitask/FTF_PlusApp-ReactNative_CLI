import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ScrollView as ScrollViewType,
} from 'react-native';
import moment, {Moment} from 'moment';

import createStyles from './styles';
import {Text12, Text14, Text15, Text18} from '../Text/Text';
import {useTheme} from '../../../shared/theme';
import {Ionicons} from '../../../shared/vectorIcons';

const {width} = Dimensions.get('window');
const DATE_ITEM_WIDTH = 60;

type DateItem = {
  date: Moment;
  day: string;
  weekday: string;
  month: string;
  year: string;
  fullDate: string;
};

const Calendar: React.FC = () => {
  const Colors = useTheme();
  const styles = createStyles(Colors, DATE_ITEM_WIDTH);
  const [selectedDate, setSelectedDate] = useState<string>(
    moment().format('YYYY-MM-DD'),
  );
  const scrollViewRef = useRef<ScrollViewType | null>(null);
  const [currentMonth, setCurrentMonth] = useState<Moment>(
    moment().startOf('month'),
  );
  const [dates, setDates] = useState<DateItem[]>([]);

  useEffect(() => {
    generateDatesForMonth(currentMonth);
  }, [currentMonth]);

  const scrollToDate = (fullDate: string) => {
    const selectedIndex = dates.findIndex(item => item.fullDate === fullDate);
    if (selectedIndex !== -1 && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        x:
          selectedIndex * (DATE_ITEM_WIDTH + 10) -
          width / 2 +
          DATE_ITEM_WIDTH / 2,
        animated: true,
      });
    }
  };

  const generateDatesForMonth = (monthMoment: Moment) => {
    const datesArray: DateItem[] = [];
    const startOfMonth = moment(monthMoment).startOf('month');
    const endOfMonth = moment(monthMoment).endOf('month');

    let currentDate = moment(startOfMonth);

    while (currentDate.isSameOrBefore(endOfMonth)) {
      datesArray.push({
        date: moment(currentDate),
        day: currentDate.format('D'),
        weekday: currentDate.format('ddd').slice(0, 3),
        month: currentDate.format('MMMM'),
        year: currentDate.format('YYYY'),
        fullDate: currentDate.format('YYYY-MM-DD'),
      });

      currentDate.add(1, 'days');
    }

    setDates(datesArray);
  };

  const goToPreviousMonth = () => {
    const prevMonth = moment(currentMonth).subtract(1, 'month');
    setCurrentMonth(prevMonth);

    //TODO: Select first day of the month
    setSelectedDate(prevMonth.format('YYYY-MM-DD'));
  };

  const goToNextMonth = () => {
    const nextMonth = moment(currentMonth).add(1, 'month');
    setCurrentMonth(nextMonth);
    setSelectedDate(nextMonth.format('YYYY-MM-DD'));
  };
  const handleDateSelect = (fullDate: string) => {
    setSelectedDate(fullDate);

    const selectedMoment = moment(fullDate);
    if (!selectedMoment.isSame(currentMonth, 'month')) {
      setCurrentMonth(selectedMoment.clone().startOf('month'));
    } else {
      setTimeout(() => {
        scrollToDate(fullDate);
      }, 100);
    }
  };

  const goToToday = () => {
    const today = moment();
    setCurrentMonth(today.clone().startOf('month'));
    const todayFormatted = today.format('YYYY-MM-DD');
    setSelectedDate(todayFormatted);
    setTimeout(() => {
      scrollToDate(todayFormatted);
    }, 100);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.monthNavigation}>
          <Ionicons
            name="chevron-back"
            size={20}
            color={Colors.Primary}
            onPress={goToPreviousMonth}
          />
          <Text18 textStyle={styles.month}>
            {currentMonth.format('MMMM YYYY')}
          </Text18>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={Colors.Primary}
            onPress={goToNextMonth}
          />
        </View>
        <TouchableOpacity onPress={goToToday}>
          <Text12 textStyle={styles.today}>Today</Text12>
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
        decelerationRate="fast">
        {dates.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.dateItem,
              selectedDate === item.fullDate
                ? styles.selectedDateItem
                : styles.unselectedDateItem,
            ]}
            onPress={() => handleDateSelect(item.fullDate)}>
            <Text15
              textStyle={[
                styles.dayNumber,
                selectedDate === item.fullDate && styles.selectedDayText,
              ]}>
              {item.day}
            </Text15>
            <Text14
              textStyle={[
                styles.weekday,
                selectedDate === item.fullDate && styles.selectedDayText,
              ]}>
              {item.weekday}
            </Text14>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default Calendar;
