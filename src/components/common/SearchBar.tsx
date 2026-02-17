import React from "react";
import { View, TextInput, TouchableOpacity, Text } from "react-native";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChangeText, placeholder = "Search courses..." }: SearchBarProps) {
  return (
    <View className="flex-row items-center bg-surface-secondary rounded-2xl px-4 py-3 gap-3">
      <Text className="text-slate-400 text-base">🔍</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#64748b"
        className="flex-1 text-white text-sm"
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText("")} activeOpacity={0.7}>
          <View className="bg-slate-600 rounded-full w-5 h-5 items-center justify-center">
            <Text className="text-white text-xs font-bold">✕</Text>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}
