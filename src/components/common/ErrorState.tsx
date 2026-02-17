import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 gap-4">
      <Text className="text-4xl">⚠️</Text>
      <Text className="text-white text-lg font-semibold text-center">
        Something went wrong
      </Text>
      <Text className="text-slate-400 text-sm text-center leading-5">{message}</Text>
      {onRetry && (
        <TouchableOpacity
          onPress={onRetry}
          className="bg-primary-500 px-6 py-3 rounded-xl mt-2"
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold">Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
