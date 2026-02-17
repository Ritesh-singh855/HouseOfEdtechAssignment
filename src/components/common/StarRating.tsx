import React, { memo } from "react";
import { View, Text } from "react-native";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
}

function StarRatingComponent({ rating, size = "md" }: StarRatingProps) {
  const textSize = size === "sm" ? "text-xs" : size === "lg" ? "text-lg" : "text-sm";
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;

  return (
    <View className="flex-row items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Text key={i} className={`${textSize} ${i < full ? "text-yellow-400" : i === full && half ? "text-yellow-300" : "text-slate-600"}`}>
          ★
        </Text>
      ))}
      <Text className={`text-slate-300 font-medium ml-1 ${textSize}`}>
        {rating.toFixed(1)}
      </Text>
    </View>
  );
}

export const StarRating = memo(StarRatingComponent);
