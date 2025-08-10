import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColorScheme } from '@/hooks/useColorScheme';
import Colors from '@/constants/Colors';

import { Text, View } from '../Themed';
import FontFamilies from '@/constants/FontFamilies';

interface HabitCardProps {

};

export default function HabitCard(props: HabitCardProps) {
  const [isChecked, setIsChecked] = useState<boolean>(false);

  const _handleOnPress = () => {
    setIsChecked(!isChecked)
    // onPress?.();
  };


  return (
    <View style={styles.container}>
      <CheckBox onPress={_handleOnPress} isChecked={isChecked} />
      <Text
        lightColor={Colors.light.tint}
        darkColor={Colors.dark.tint}
        style={[styles.habitTitle, isChecked && { opacity: 0.3, textDecorationLine: 'line-through' }]}
      >
        Workout weights
      </Text>
    </View>
  )
};

interface CheckBoxProps {
  onPress: () => void;
  isChecked: boolean;
}

const CheckBox: React.FC<CheckBoxProps> = ({ onPress, isChecked }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.checkbox, {
      backgroundColor: isChecked ? '#0C8CE9' : 'transparent'
    }]}>
      {isChecked && (
        <Ionicons name='checkmark' size={14} color={Colors.common.white}/>
      )}
    </TouchableOpacity>
  )
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 72,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  habitTitle: {
    fontSize: 16,
    fontFamily: FontFamilies.InterMedium,
    lineHeight: 24,
    marginLeft: 16,
  },
  checkbox: {
    height: 20,
    width: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#D1DBE8",
    alignItems: 'center',
    justifyContent: 'center',
  }
});
