import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

const LINES = [
  'Reading your answers…',
  'Estimating your daily burn…',
  'Balancing your macros…',
  'Finishing your plan…',
];
const TICK = 700;

export default function BuildingPlan() {
  const router = useRouter();
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => n + 1), TICK);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (i >= LINES.length) router.replace('/onboarding/plan');
  }, [i, router]);

  return (
    <View className="flex-1 items-center justify-center bg-[#FEFDFD] px-[40px]">
      <StatusBar style="dark" />
      <Image
        source={require('@/assets/images/logo-mark.png')}
        style={{ width: 84, height: 96 }}
        contentFit="contain"
      />
      <Text className="mt-[34px] text-center text-[28px] font-bold leading-[34px] text-black">
        Building your plan
      </Text>
      <Text className="mt-[8px] text-center text-[16px] leading-[22px] text-[#4A4A52]">
        {LINES[Math.min(i, LINES.length - 1)]}
      </Text>
      <View className="mt-[30px] h-[5px] w-[210px] overflow-hidden rounded-full bg-[#E8E8EA]">
        <View
          className="h-full rounded-full bg-black"
          style={{ width: `${Math.min(100, ((i + 1) / LINES.length) * 100)}%` }}
        />
      </View>
    </View>
  );
}
