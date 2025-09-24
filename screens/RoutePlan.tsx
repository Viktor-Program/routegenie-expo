import React from 'react';
import { View, Text } from 'react-native';
import tw from 'twrnc';
import { Card, CardHeader, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';

const CrewChip = ({ name, load }) => (
  <View style={tw`flex-row items-center justify-between rounded-xl border border-[#1f2937] p-2.5 bg-slate-950`}>
    <Text style={tw`text-white text-sm`}>{name}</Text>
    <Text style={tw`text-gray-400 text-xs`}>Load: {load}%</Text>
  </View>
);

export default function RoutePlan() {
  return (
    <View style={tw`gap-4`}>
      <Card>
        <CardHeader>
          <Text style={tw`text-white text-lg font-semibold`}>Optimized Day Plan</Text>
          <Text style={tw`text-gray-400 text-xs mt-1`}>Sequence, travel time, and service windows</Text>
        </CardHeader>
        <CardContent>
          <View style={tw`rounded-xl border border-[#1f2937] bg-slate-950 h-56 items-center justify-center`}>
            <Text style={tw`text-gray-300 text-sm`}>Map preview (routes & clusters)</Text>
          </View>
          <View style={tw`mt-4 gap-2`}>
            {[
              {id: 1, time: "8:00–9:15 AM", zip: "95747", name: "Anderson", miles: 4.2},
              {id: 2, time: "10:00–11:15 AM", zip: "95678", name: "Lopez", miles: 6.1},
              {id: 3, time: "12:00–1:30 PM", zip: "95661", name: "Sharma", miles: 3.8},
              {id: 4, time: "2:30–4:00 PM", zip: "95765", name: "Nguyen", miles: 7.5},
            ].map(s => (
              <View key={s.id} style={tw`flex-row items-center justify-between rounded-2xl border border-[#1f2937] p-3 bg-slate-950`}>
                <View style={tw`flex-row items-center gap-3`}>
                  <Badge>Stop {s.id}</Badge>
                  <View>
                    <Text style={tw`text-white font-medium`}>{s.time} · {s.zip}</Text>
                    <Text style={tw`text-gray-400 text-xs`}>{s.name} · {s.miles} mi from prev</Text>
                  </View>
                </View>
                <View style={tw`flex-row gap-2`}>
                  <Button variant="outline">Up</Button>
                  <Button variant="outline">Down</Button>
                  <Button>Lock</Button>
                </View>
              </View>
            ))}
          </View>
          <View style={tw`mt-4 gap-3`}>
            <View style={tw`rounded-xl border border-[#1f2937] p-3 bg-slate-950`}>
              <View style={tw`flex-row justify-between`}><Text style={tw`text-gray-400`}>Total jobs</Text><Text style={tw`text-white`}>4</Text></View>
              <View style={tw`flex-row justify-between`}><Text style={tw`text-gray-400`}>Est. drive time</Text><Text style={tw`text-white`}>1h 02m</Text></View>
              <View style={tw`flex-row justify-between`}><Text style={tw`text-gray-400`}>Est. miles</Text><Text style={tw`text-white`}>21.6</Text></View>
              <View style={tw`flex-row justify-between`}><Text style={tw`text-gray-400`}>Utilization</Text><Text style={tw`text-white`}>78%</Text></View>
            </View>
            <View style={tw`rounded-xl border border-[#1f2937] p-3 bg-slate-950`}>
              <Text style={tw`text-white font-medium mb-2`}>What‑if optimizer</Text>
              <Button>Re-optimize</Button>
            </View>
            <View style={tw`rounded-xl border border-[#1f2937] p-3 bg-slate-950`}>
              <Text style={tw`text-gray-400 text-xs`}>Notes: Static mockups. Hook your scheduling logic/traffic API to power suggestions, constraints, and ETA updates.</Text>
            </View>
          </View>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <Text style={tw`text-white text-lg font-semibold`}>Today’s Route Snapshot</Text>
          <Text style={tw`text-gray-400 text-xs mt-1`}>High-level load and proximity overview</Text>
        </CardHeader>
        <CardContent>
          <View style={tw`flex-row flex-wrap gap-3`}>
            <View style={tw`w-[31%]`}><CrewChip name="Crew A – North" load={72} /></View>
            <View style={tw`w-[31%]`}><CrewChip name="Crew B – Central" load={55} /></View>
            <View style={tw`w-[31%]`}><CrewChip name="Crew C – South" load={31} /></View>
          </View>
        </CardContent>
      </Card>
    </View>
  );
}
