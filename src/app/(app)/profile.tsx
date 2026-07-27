import { useAuth, useUser } from '@clerk/expo';
import { useQueryClient } from '@tanstack/react-query';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MACROS } from '@/constants/macros';
import { useProfile } from '@/lib/api';

const GOALS = { lose: 'Lose weight', maintain: 'Maintain weight', gain: 'Gain weight' };
const ACTIVITY = {
  sedentary: 'Sedentary',
  light: 'Lightly active',
  moderate: 'Moderately active',
  very: 'Very active',
  extra: 'Extra active',
};

// A9: stored metric, converted at the display edge only
const height = (cm: number | null | undefined, imperial: boolean) => {
  if (!cm) return '—';
  if (!imperial) return `${Math.round(cm)} cm`;
  const inches = Math.round(cm / 2.54);
  return `${Math.floor(inches / 12)}' ${inches % 12}"`;
};

const weight = (kg: number | null | undefined, imperial: boolean) => {
  if (!kg) return '—';
  return imperial ? `${Math.round(kg * 2.20462)} lb` : `${kg.toFixed(1)} kg`;
};

export default function Profile() {
  const insets = useSafeAreaInsets();
  const { signOut } = useAuth();
  const { user } = useUser();
  const queryClient = useQueryClient();

  // ponytail: display-only for now, persisted with unit_preference on PATCH /api/profile
  const [imperial, setImperial] = useState(false);

  const { data: profile } = useProfile();
  const plan = {
    calories: profile?.dailyCalories ?? 0,
    protein: profile?.proteinG ?? 0,
    carbs: profile?.carbsG ?? 0,
    fat: profile?.fatG ?? 0,
  };
  // ponytail: streak is derived in SQL from meals (PLAN phase 5).
  const streak = 0;

  const memberSince = user?.createdAt
    ? user.createdAt.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : '—';

  const rows: [string, string][] = [
    ['Height', height(profile?.heightCm, imperial)],
    ['Current weight', weight(profile?.weightKg, imperial)],
    ['Goal weight', weight(profile?.targetWeightKg, imperial)],
    ['Goal', profile?.goal ? GOALS[profile.goal] : '—'],
    ['Activity level', profile?.activityLevel ? ACTIVITY[profile.activityLevel] : '—'],
    [
      'Pace',
      profile?.paceKgPerWeek
        ? `${weight(profile.paceKgPerWeek, imperial)} / week`.replace('.0', '')
        : '—',
    ],
    [
      'Diet',
      profile?.dietPreference
        ? profile.dietPreference[0].toUpperCase() + profile.dietPreference.slice(1)
        : '—',
    ],
  ];

  return (
    <View collapsable={false} className="flex-1 bg-[#FEFDFD]" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 28 }}>
        <Text className="ml-[22px] mt-[10px] text-[30px] font-bold tracking-[-0.6px] text-black">
          Profile
        </Text>

        <View className="mx-[22px] mt-[18px] flex-row items-center rounded-[20px] border border-[#EDEDEF] bg-white p-[16px]">
          {user?.imageUrl ? (
            <Image
              source={{ uri: user.imageUrl }}
              style={{ width: 56, height: 56, borderRadius: 28 }}
              contentFit="cover"
            />
          ) : (
            <View className="h-[56px] w-[56px] items-center justify-center rounded-full bg-[#F3F3F7]">
              <SymbolView name="person.fill" size={26} tintColor="#B4B4BC" />
            </View>
          )}
          <View className="ml-[14px] flex-1">
            <Text numberOfLines={1} className="text-[18px] font-bold text-black">
              {user?.fullName ?? user?.firstName ?? 'Your profile'}
            </Text>
            <Text numberOfLines={1} className="mt-[2px] text-[14px] text-[#6E6E78]">
              {user?.primaryEmailAddress?.emailAddress ?? 'Signed in'}
            </Text>
          </View>
        </View>

        <View className="mx-[22px] mt-[10px] flex-row gap-[10px]">
          <View className="flex-1 rounded-[18px] border border-[#EDEDEF] bg-white px-[16px] py-[14px]">
            <SymbolView name="flame.fill" size={18} tintColor="#F4685C" />
            <Text className="mt-[8px] text-[20px] font-bold text-black">{streak}</Text>
            <Text className="text-[13px] text-[#6E6E78]">Day streak</Text>
          </View>
          <View className="flex-1 rounded-[18px] border border-[#EDEDEF] bg-white px-[16px] py-[14px]">
            <SymbolView name="calendar" size={18} tintColor="#000000" />
            <Text className="mt-[8px] text-[20px] font-bold text-black">{memberSince}</Text>
            <Text className="text-[13px] text-[#6E6E78]">Member since</Text>
          </View>
        </View>

        <Text className="ml-[22px] mt-[24px] text-[13px] font-semibold uppercase tracking-[0.6px] text-[#8A8A90]">
          Daily targets
        </Text>
        <View className="mx-[22px] mt-[8px] rounded-[20px] border border-[#EDEDEF] bg-white px-[20px] py-[18px]">
          <View className="flex-row items-end">
            <Text className="text-[34px] font-bold leading-[38px] tracking-[-0.8px] text-black">
              {plan.calories.toLocaleString('en-US')}
            </Text>
            <Text className="mb-[5px] ml-[8px] text-[15px] text-[#6E6E78]">calories / day</Text>
          </View>
          <View className="mt-[16px] flex-row border-t border-[#F2F2F4] pt-[16px]">
            {MACROS.map((macro) => (
              <View key={macro.key} className="flex-1 flex-row items-center">
                <SymbolView name={macro.icon} size={17} tintColor={macro.color} />
                <View className="ml-[8px]">
                  <Text className="text-[16px] font-bold text-black">{plan[macro.key]}g</Text>
                  <Text className="text-[12px] text-[#6E6E78]">{macro.label}</Text>
                </View>
              </View>
            ))}
          </View>
          {profile?.planRationale ? (
            <Text className="mt-[14px] text-[13px] leading-[18px] text-[#8A8A90]">
              {profile.planRationale}
            </Text>
          ) : null}
        </View>

        <Text className="ml-[22px] mt-[24px] text-[13px] font-semibold uppercase tracking-[0.6px] text-[#8A8A90]">
          Your info
        </Text>
        {/* ponytail: read-only until PATCH /api/profile exists (PLAN phase 6) — editing a
            stat there is what regenerates the targets in the background. */}
        <View className="mx-[22px] mt-[8px] rounded-[20px] border border-[#EDEDEF] bg-white">
          {rows.map(([label, value], i) => (
            <View
              key={label}
              className="flex-row items-center px-[20px] py-[14px]"
              style={i > 0 ? { borderTopWidth: 1, borderTopColor: '#F2F2F4' } : undefined}>
              <Text className="flex-1 text-[16px] text-black">{label}</Text>
              <Text className="text-[16px] font-semibold text-[#4A4A52]">{value}</Text>
            </View>
          ))}
        </View>

        <Text className="ml-[22px] mt-[24px] text-[13px] font-semibold uppercase tracking-[0.6px] text-[#8A8A90]">
          Preferences
        </Text>
        <View className="mx-[22px] mt-[8px] flex-row items-center rounded-[20px] border border-[#EDEDEF] bg-white px-[20px] py-[14px]">
          <Text className="flex-1 text-[16px] text-black">Units</Text>
          <View className="flex-row rounded-full bg-[#F3F3F7] p-[3px]">
            {[
              ['Metric', false],
              ['Imperial', true],
            ].map(([label, value]) => (
              <Pressable
                key={String(label)}
                onPress={() => setImperial(value as boolean)}
                className="rounded-full px-[16px] py-[6px]"
                style={imperial === value ? { backgroundColor: '#FFFFFF' } : undefined}>
                <Text
                  className="text-[14px] font-semibold"
                  style={{ color: imperial === value ? '#000000' : '#8A8A90' }}>
                  {label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Pressable
          onPress={async () => {
            await signOut();
            queryClient.clear(); // never show the next account this one's targets
          }}
          className="mx-[22px] mt-[24px] h-[50px] items-center justify-center rounded-[15px] border border-[#DEDEE2] bg-white active:opacity-90">
          <Text className="text-[17px] font-semibold text-black">Sign out</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
