import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColorScheme } from '@/hooks/useColorScheme';
import Colors from '@/constants/Colors';

import { Text, View } from '../Themed';
import FontFamilies from '@/constants/FontFamilies';

interface GoalCardProps {

};

export default function GoalCard(props: GoalCardProps) {
  const colorScheme = useColorScheme();
  const { light: { tint: tintLight }, dark: { tint: tintDark } } = Colors
  return (
    <Pressable>
      <View style={styles.container}>
        <View style={[styles.icon_container, { backgroundColor: Colors[colorScheme ?? 'light'].goalIconContainer }]}>
          <Text style={styles.icon}>💪🏾</Text>
        </View>
        <View>
        <Text lightColor={tintLight} darkColor={tintDark} style={styles.goal_title}>Reach 103kg of body weight</Text>
        <Text style={styles.goal_subtitle} lightColor='#4F7396' darkColor='#94ADC7'>20% complete</Text>
        </View>
      </View>
    </Pressable>
  )
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 72,
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center'
  },
  icon_container: {
    height: 48,
    width: 48,
    borderRadius: 8,
    marginRight: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  icon: {
    fontSize: 20
  },
  goal_title: {
    fontSize: 16,
    fontFamily: FontFamilies.InterMedium,
    lineHeight: 24
  },
  goal_subtitle: {
    fontSize: 14,
    fontFamily: FontFamilies.InterRegular,
    lineHeight: 21
  }
})