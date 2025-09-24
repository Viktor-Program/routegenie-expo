import React from 'react';
import { View } from 'react-native';
import tw from 'twrnc';

export const Card = ({ style, children }) => (
  <View style={tw.style(`rounded-2xl bg-slate-900 border border-[#1f2937]`, style)}>{children}</View>
);
export const CardHeader = ({ style, children }) => (
  <View style={tw.style(`px-5 py-4 border-b border-[#1f2937]`, style)}>{children}</View>
);
export const CardContent = ({ style, children }) => (
  <View style={tw.style(`px-5 py-4`, style)}>{children}</View>
);