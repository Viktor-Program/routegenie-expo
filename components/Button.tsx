import React from 'react';
import { Text, Pressable } from 'react-native';
import tw from 'twrnc';

export const Button = ({ variant='primary', style, onPress, children }) => {
  const styles = {
    primary: 'bg-[#4f46e5]',
    outline: 'bg-transparent border border-[#1f2937]',
    secondary: 'bg-slate-800 border border-[#1f2937]',
  };
  return (
    <Pressable onPress={onPress} style={tw.style(`rounded-2xl px-4 py-2`, styles[variant], style)}>
      <Text style={tw`text-white text-sm`}>{children}</Text>
    </Pressable>
  );
};