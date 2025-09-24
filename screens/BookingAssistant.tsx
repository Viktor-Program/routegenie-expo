import React from 'react';
import { View, Text } from 'react-native';
import tw from 'twrnc';
import { Card, CardHeader, CardContent } from '../components/Card';
import { Input } from '../components/Input';
import { Textarea } from '../components/Textarea';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';

const Label = ({ children }) => (<Text style={tw`text-sm text-gray-300 mb-1`}>{children}</Text>);
const Field = ({ label, children }) => (<View style={tw`mb-3`}><Label>{label}</Label>{children}</View>);
const Pill = ({ children }) => (<View style={tw`rounded-full border border-[#1f2937] px-3 py-1`}><Text style={tw`text-gray-200 text-xs`}>{children}</Text></View>);

export default function BookingAssistant() {
  return (
    <View style={tw`gap-4`}>
      <Card>
        <CardHeader>
          <Text style={tw`text-white text-lg font-semibold`}>On-the-fly Booking</Text>
          <Text style={tw`text-gray-400 text-xs mt-1`}>Enter basics and let AI suggest optimal slots.</Text>
        </CardHeader>
        <CardContent>
          <View style={tw`gap-3`}>
            <Field label="Client name"><Input placeholder="Jane Doe" /></Field>
            <Field label="Phone (optional)"><Input placeholder="(555) 123-4567" keyboardType="phone-pad" /></Field>
            <Field label="ZIP code"><Input placeholder="95747" keyboardType="numeric" /></Field>
            <Field label="Service type"><Input placeholder="Mobile Detail – Basic" /></Field>
            <Field label="Estimated duration"><Input placeholder="1h 30m" /></Field>
            <Field label="Flexibility window"><Input placeholder="±30 min" /></Field>
            <Field label="Client availability (days)">
              <View style={tw`flex-row flex-wrap gap-2`}>
                {['Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (<Badge key={d}>{d}</Badge>))}
              </View>
            </Field>
            <Field label="Client availability (time)">
              <View style={tw`flex-row gap-2`}>
                <Input placeholder="Start e.g. 9:00 AM" />
                <Input placeholder="End e.g. 1:30 PM" />
              </View>
            </Field>
            <Field label="Notes (gate code, vehicle, etc.)"><Textarea placeholder="Black SUV, covered carport, prefers text updates" /></Field>
            <Field label="Priority">
              <View style={tw`flex-row gap-2`}>
                <Pill>Standard</Pill><Pill>VIP</Pill><Pill>Emergency</Pill>
              </View>
            </Field>
            <View style={tw`flex-row justify-end gap-2 mt-2`}>
              <Button variant="secondary">Preview Route Impact</Button>
              <Button>Suggest Slots</Button>
            </View>
            <View style={tw`mt-3 gap-2`}>
              <Text style={tw`text-gray-400 text-sm`}>AI suggestions for ZIP <Text style={tw`text-white font-semibold`}>95747</Text>:</Text>
              {[
                {time: "Today · 11:15 AM – 12:45 PM", crew: "Crew A", travel: "+8 min vs current route", score: 92},
                {time: "Today · 2:30 PM – 4:00 PM", crew: "Crew B", travel: "−12 min vs current route", score: 97},
                {time: "Tomorrow · 9:00 AM – 10:30 AM", crew: "Crew A", travel: "+3 min vs current route", score: 90},
              ].map((s, i) => (
                <View key={i} style={tw`flex-row items-center justify-between rounded-2xl border border-[#1f2937] p-3 bg-slate-950`}>
                  <View>
                    <Text style={tw`text-white font-medium`}>{s.time}</Text>
                    <Text style={tw`text-gray-400 text-xs`}>{s.crew} • {s.travel}</Text>
                  </View>
                  <View style={tw`flex-row items-center gap-2`}>
                    <Badge>Fit {s.score}%</Badge>
                    <Button variant="outline">Add</Button>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </CardContent>
      </Card>
    </View>
  );
}
