import { Text, TextProps } from './Themed';
import FontFamilies from '@/constants/FontFamilies';

export function MonoText(props: TextProps) {
  return <Text {...props} style={[props.style, { fontFamily: 'SpaceMono' }]} />;
}

export function InterText(props: TextProps) {
  return <Text {...props} style={[props.style, { fontFamily: FontFamilies.InterRegular }]} />;
}
