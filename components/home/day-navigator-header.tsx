import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColorScheme } from '@/hooks/useColorScheme';
import Colors from '@/constants/Colors';


import { Text, View } from '../Themed';
import FontFamilies from '@/constants/FontFamilies';

export interface DayNavigatorHeaderProps {
  
}

export default function DayNavigatorHeader() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const color = Colors[colorScheme ?? 'light'].tint;
  const backgroundColor = Colors[colorScheme ?? 'light'].background;

  return (
    <View style={[styles.container, {  marginTop:  insets.top, backgroundColor }]}>
      <TouchableOpacity activeOpacity={0.5}>
        <View style={styles.arrowButton}>
          <Ionicons name='arrow-back' size={24} color={color}/>
        </View>
      </TouchableOpacity>
      <View style={styles.titleContainer}>
        <Text lightColor={Colors.light.tint} darkColor={Colors.dark.tint} style={styles.title}>Monday, September 29, 2025</Text>
      </View>
      <TouchableOpacity activeOpacity={0.5}>
        <View style={[styles.arrowButton, {alignItems: 'flex-end'}]}>
          <Ionicons name='arrow-forward' size={24} color={color}/>
        </View>
      </TouchableOpacity>
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 16,
    height: 45,
    flexDirection: 'row',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  arrowButton: {
    height: '100%',
    width: 30,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: FontFamilies.InterBold,
    lineHeight: 23
  }
})