import React, { memo, useCallback } from "react";
import { View, Text, TouchableOpacity, Pressable } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useAppDispatch } from "@/hooks/useRedux";
import { useBookmarks } from "@/hooks/useBookmarks";
import { setSelected } from "@/store/slices/coursesSlice";
import type { Course } from "@/types";
import { Ionicons } from "@expo/vector-icons"; // Assuming you have vector icons, if not, replace with Text

interface CourseCardProps {
  course: Course;
}

// Mapped colors for a more cohesive look
const LEVEL_COLORS: Record<string, string> = {
  Beginner: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  Intermediate: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  Advanced: "text-rose-400 bg-rose-500/10 border-rose-500/20",
};

function CourseCardComponent({ course }: CourseCardProps) {
  const dispatch = useAppDispatch();
  const { isBookmarked, handleToggle } = useBookmarks();
  const bookmarked = isBookmarked(course.id);

  const levelStyle = LEVEL_COLORS[course.level] || "text-primary-400 bg-primary-500/10";

  const handlePress = useCallback(() => {
    dispatch(setSelected(course));
    router.push(`/course/${course.id}`);
  }, [course, dispatch]);

  const handleBookmark = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation?.();
      handleToggle(course.id);
    },
    [course.id, handleToggle]
  );

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.9}
      className="mb-6 w-full"
    >
      <View 
        className="rounded-3xl bg-neutral-900 border border-white/5 overflow-hidden"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.3,
          shadowRadius: 15,
          elevation: 10,
        }}
      >
        {/* ── Image Section ── */}
        <View className="relative h-48 w-full">
          <Image
            source={{ uri: course.thumbnail }}
            className="w-full h-full"
            contentFit="cover"
            transition={300}
          />
          
          {/* Dark Gradient Overlay for text readability at bottom of image */}
          <View className="absolute inset-0 bg-black/10" /> 
          
          {/* Top Row: Level Badge & Bookmark */}
          <View className="absolute top-0 left-0 right-0 p-4 flex-row justify-between items-start">
            {/* Glass Badge for Level */}
            <View className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              <Text className="text-white/90 text-[10px] font-bold uppercase tracking-widest">
                {course.level}
              </Text>
            </View>

            {/* Bookmark Button */}
            <Pressable
              onPress={handleBookmark}
              className={`w-10 h-10 rounded-full items-center justify-center border ${
                bookmarked 
                  ? "bg-rose-500 border-rose-400" 
                  : "bg-black/30 border-white/20"
              }`}
            >
              <Ionicons 
                name={bookmarked ? "bookmark" : "bookmark-outline"} 
                size={18} 
                color="white" 
              />
            </Pressable>
          </View>
        </View>

        {/* ── Content Section ── */}
        <View className="p-5 gap-4">
          
          {/* Header: Rating & Category */}
          <View className="flex-row items-center justify-between">
            <Text className="text-primary-400 text-xs font-bold uppercase tracking-widest">
              {course.category}
            </Text>
            <View className="flex-row items-center gap-1">
              <Ionicons name="star" size={14} color="#FBBF24" />
              <Text className="text-neutral-200 font-bold text-xs">
                {course.rating.toFixed(1)} <Text className="text-neutral-500 font-normal">({course.enrolledCount})</Text>
              </Text>
            </View>
          </View>

          {/* Title & Description */}
          <View className="gap-1.5">
            <Text 
              numberOfLines={2} 
              className="text-white text-lg font-bold leading-7 tracking-tight"
            >
              {course.title}
            </Text>
            <Text 
              numberOfLines={2} 
              className="text-neutral-400 text-sm leading-5"
            >
              {course.description}
            </Text>
          </View>

          {/* Divider */}
          <View className="h-[1px] bg-white/5 w-full" />

          {/* Footer: Instructor & Price */}
          <View className="flex-row items-center justify-between">
            
            {/* Instructor Info */}
            <View className="flex-row items-center gap-2.5 flex-1 mr-4">
              <Image
                source={{ uri: course.instructor.avatar }}
                className="w-8 h-8 rounded-full border border-white/10"
              />
              <View>
                <Text className="text-neutral-200 text-xs font-semibold" numberOfLines={1}>
                  {course.instructor.name}
                </Text>
                <View className="flex-row items-center gap-1">
                  <Ionicons name="time-outline" size={10} color="#9ca3af" />
                  <Text className="text-neutral-500 text-[10px]">
                    {course.duration}
                  </Text>
                </View>
              </View>
            </View>

            {/* Price Tag */}
            <View className="flex-row items-end gap-1">
               <Text className="text-lg font-bold text-white">
                ${Math.floor(course.price)}
               </Text>
               <Text className="text-sm font-semibold text-neutral-500 mb-1">
                .{(course.price % 1).toFixed(2).substring(2)}
               </Text>
            </View>

          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export const CourseCard = memo(CourseCardComponent);