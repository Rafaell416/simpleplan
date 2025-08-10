import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import DayNavigatorHeader from '@/components/home/day-navigator-header';
import HabitCard from '@/components/home/habit-card';

const habits = [{
  title: "Workout weights",
},
{
  title: "Read book"
},
{
  title: "Boxing workout"
}
]

export default function TabOneScreen() {
  return (
    <View style={styles.flex}>
      <DayNavigatorHeader />
      <HabitCard />
      <HabitCard />
      <HabitCard />
      <HabitCard />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
