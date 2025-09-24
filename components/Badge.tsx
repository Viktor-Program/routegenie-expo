import React from 'react';
import { Text, View } from 'react-native';
import tw from 'twrnc';

export const Badge = ({ style, children }) => (
  <View style={tw.style(`rounded-full border border-[#1f2937] px-3 py-1`, style)}>
    <Text style={tw`text-xs text-gray-200`}>{children}</Text>
  </View>
);