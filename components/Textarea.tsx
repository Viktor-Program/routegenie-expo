import React from 'react';
import { TextInput } from 'react-native';
import tw from 'twrnc';

export const Textarea = (props) => (
  <TextInput multiline numberOfLines={4} placeholderTextColor="#94a3b8" style={tw`w-full rounded-xl border border-[#1f2937] bg-slate-950 px-3 py-2 text-white min-h-[100px]`} {...props} />
);