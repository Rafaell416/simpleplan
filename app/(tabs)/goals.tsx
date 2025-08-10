import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import FontFamilies from '@/constants/FontFamilies';
import Colors from '@/constants/Colors';
import GoalCard from '@/components/goals/goal-card';

export default function GoalsTabScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title} lightColor={Colors.light.tint} darkColor={Colors.dark.tint}>Quarterly</Text>
      <GoalCard />
      <GoalCard />
      <GoalCard />
      <GoalCard />
      <Text style={styles.title} lightColor={Colors.light.tint} darkColor={Colors.dark.tint}>Monthly</Text>
      <Text style={styles.title} lightColor={Colors.light.tint} darkColor={Colors.dark.tint}>Weekly</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 18
  },
  title: {
    fontSize: 18,
    fontFamily: FontFamilies.InterBold,
    lineHeight: 23
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
