/**
 * Button -- a Pressable with a label.
 *
 * It carries no styling of its own. Everything visual arrives as a prop:
 *
 *   style        the normal look
 *   pressedStyle merged over `style` only while the button is held down
 *   textStyle    the look of the label
 *
 * The `({ pressed })` style function is already wired up -- that is the only
 * way to react to a press, and a static style object cannot do it.
 */
import React from 'react';
import {Pressable, Text} from 'react-native';

export default function Button({
  label,
  onPress,
  style,
  pressedStyle,
  textStyle,
  ...rest
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [style, pressed && pressedStyle]}
      {...rest}>
      <Text style={textStyle}>{label}</Text>
    </Pressable>
  );
}
