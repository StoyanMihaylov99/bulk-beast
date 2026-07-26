import { useAuth, useUser } from '@clerk/expo';
import { Redirect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView, type SFSymbol } from 'expo-symbols';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { answers, buildPlan } from '@/onboarding/steps';

/**
 * ponytail: placeholder for the real Home dashboard (PLAN phase 5). It exists so the
 * auth flow lands somewhere real and so session persistence is visible after a restart.
 */
export default function Home() {
  const insets = useSafeAreaInsets();
  const { isLoaded, isSignedIn, signOut } = useAuth();
  const { user } = useUser();
  // answers live in memory only, so a relaunched app has no plan to show yet
  const plan = answers.gender ? buildPlan() : null;

  if (!isLoaded) return null;
  if (!isSignedIn) return <Redirect href="/" />;

  const rows: [SFSymbol, string, string][] = plan
    ? [
        ['flame.fill', 'Calories', `${plan.calories.toLocaleString('en-US')} / day`],
        ['bolt.fill', 'Protein', `${plan.protein} g`],
        ['leaf.fill', 'Carbs', `${plan.carbs} g`],
        ['drop.fill', 'Fat', `${plan.fat} g`],
      ]
    : [];

  return (
    <View
      className="flex-1 bg-[#FEFDFD]"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <StatusBar style="dark" />

      <Text className="ml-[26px] mt-[24px] text-[32px] font-bold leading-[38px] text-black">
        You&apos;re all set{user?.firstName ? `, ${user.firstName}` : ''}
      </Text>
      <Text className="ml-[26px] mt-[6px] w-[290px] text-[17px] leading-[23px] text-[#4A4A52]">
        {user?.primaryEmailAddress?.emailAddress ?? 'Signed in'}
      </Text>

      {rows.length ? (
        <View className="mx-[26px] mt-[30px] rounded-[16px] border border-[#EDEDEF] bg-white">
          {rows.map(([icon, label, value], i) => (
            <View
              key={label}
              className="flex-row items-center px-[20px] py-[16px]"
              style={i > 0 ? { borderTopWidth: 1, borderTopColor: '#F2F2F4' } : undefined}>
              <SymbolView name={icon} size={20} tintColor="#000000" />
              <Text className="ml-[14px] flex-1 text-[16px] font-semibold text-black">{label}</Text>
              <Text className="text-[16px] text-[#4A4A52]">{value}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text className="ml-[26px] mt-[30px] w-[300px] text-[16px] leading-[22px] text-[#6E6E78]">
          Your daily targets will appear here once your plan is saved to your account.
        </Text>
      )}

      <View className="flex-1" />

      <Pressable
        onPress={() => signOut()}
        className="mx-[26px] mb-[16px] h-[50px] items-center justify-center rounded-[15px] border border-[#DEDEE2] bg-white active:opacity-90">
        <Text className="text-[17px] font-semibold text-black">Sign out</Text>
      </Pressable>
    </View>
  );
}
