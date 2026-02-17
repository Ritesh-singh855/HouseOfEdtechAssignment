import React from "react";
import { View, ActivityIndicator, Text } from "react-native";

interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
}

export function LoadingSpinner({ message, fullScreen = false }: LoadingSpinnerProps) {
  if (fullScreen) {
    return (
      <View className="flex-1 bg-surface items-center justify-center gap-4">
        <ActivityIndicator size="large" color="#6366f1" />
        {message && (
          <Text className="text-slate-400 text-sm">{message}</Text>
        )}
      </View>
    );
  }

  return (
    <View className="items-center justify-center py-8 gap-3">
      <ActivityIndicator size="small" color="#6366f1" />
      {message && <Text className="text-slate-400 text-xs">{message}</Text>}
    </View>
  );
}
