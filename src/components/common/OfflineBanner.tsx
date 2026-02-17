import React from "react";
import { View, Text } from "react-native";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";

export function OfflineBanner() {
  const { isOffline } = useNetworkStatus();

  if (!isOffline) return null;

  return (
    <View className="bg-red-500 px-4 py-2 flex-row items-center justify-center">
      <Text className="text-white text-xs font-semibold text-center">
        No internet connection — showing cached content
      </Text>
    </View>
  );
}
