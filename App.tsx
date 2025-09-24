import React, { useState } from 'react';
import { SafeAreaView, View, Text, Pressable, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import tw from 'twrnc';
import BookingAssistant from './screens/BookingAssistant';
import RoutePlan from './screens/RoutePlan';

export default function App() {
  const [tab, setTab] = useState('booking');
  return (
    <SafeAreaView style={tw`flex-1 bg-[#0b1220]`}>
      <StatusBar style="light" />
      <ScrollView style={tw`flex-1 bg-[#0b1220]`}>
        <View style={tw`px-5 pt-6`}>
          <View style={tw`flex-row items-center justify-between mb-4`}>
            <View>
              <Text style={tw`text-white text-3xl font-semibold`}>RouteGenie<Text style={tw`text-[#4f46e5]`}>.ai</Text></Text>
              <Text style={tw`text-gray-400 text-xs`}>AI-powered scheduling & routing</Text>
            </View>
            <View style={tw`flex-row`}>
              <Pressable style={tw`px-4 py-2 rounded-2xl bg-slate-800 border border-[#1f2937] mr-2`}>
                <Text style={tw`text-white`}>Settings</Text>
              </Pressable>
              <Pressable style={tw`px-4 py-2 rounded-2xl bg-[#4f46e5]`}>
                <Text style={tw`text-white`}>New Job</Text>
              </Pressable>
            </View>
          </View>

          <View style={tw`flex-row bg-slate-800 rounded-2xl p-1 mb-4`}>
            <Pressable onPress={()=>setTab('booking')} style={[tw`flex-1 px-4 py-2 rounded-xl`, tab==='booking' && tw`bg-slate-700`]}>
              <Text style={tw`text-white text-center`}>1) Booking Assistant</Text>
            </Pressable>
            <Pressable onPress={()=>setTab('route')} style={[tw`flex-1 px-4 py-2 rounded-xl`, tab==='route' && tw`bg-slate-700`]}>
              <Text style={tw`text-white text-center`}>2) Route Plan</Text>
            </Pressable>
          </View>

          {tab==='booking' ? <BookingAssistant/> : <RoutePlan/>}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}