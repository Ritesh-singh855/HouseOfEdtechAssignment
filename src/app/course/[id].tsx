import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { enrollCourse } from "@/store/slices/coursesSlice";
import {
  selectSelectedCourse,
  selectIsEnrolled,
  selectIsBookmarked,
} from "@/store/selectors";
import { useBookmarks } from "@/hooks/useBookmarks";
import { StarRating } from "@/components/common/StarRating";

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const course = useAppSelector(selectSelectedCourse);
  const isEnrolledSelector = useAppSelector(selectIsEnrolled(id ?? ""));
  const isBookmarkedSelector = useAppSelector(selectIsBookmarked(id ?? ""));
  const { handleToggle } = useBookmarks();
  const [enrolling, setEnrolling] = useState(false);
  const [justEnrolled, setJustEnrolled] = useState(false);

  const handleEnroll = useCallback(async () => {
    if (!course || isEnrolledSelector) return;
    setEnrolling(true);
    await new Promise((r) => setTimeout(r, 800));
    dispatch(enrollCourse(course.id));
    setJustEnrolled(true);
    setEnrolling(false);
  }, [course, isEnrolledSelector, dispatch]);

  const handleWebView = useCallback(() => {
    if (course) router.push(`/webview/${course.id}`);
  }, [course]);

  if (!course) {
    return (
      <SafeAreaView className="flex-1 bg-surface items-center justify-center">
        <Text className="text-white">Course not found</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4">
          <Text className="text-primary-400">Go back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const enrolled = isEnrolledSelector || justEnrolled;

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="relative">
          <Image
            source={{ uri: course.thumbnail }}
            className="w-full h-56"
            contentFit="cover"
            transition={300}
            cachePolicy="memory-disk"
          />
          <View className="absolute inset-0 bg-black/30" />
          <View className="absolute top-4 left-4 right-4 flex-row justify-between items-center">
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-10 h-10 rounded-full bg-black/50 items-center justify-center"
              activeOpacity={0.8}
            >
              <Text className="text-white text-base">←</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleToggle(course.id)}
              className={`w-10 h-10 rounded-full items-center justify-center ${
                isBookmarkedSelector ? "bg-primary-500" : "bg-black/50"
              }`}
              activeOpacity={0.8}
            >
              <Text className="text-base">{isBookmarkedSelector ? "🔖" : "📑"}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="px-5 pt-5 gap-4">
          <View className="flex-row flex-wrap gap-2">
            <View className="bg-primary-500/20 border border-primary-500/40 px-3 py-1 rounded-full">
              <Text className="text-primary-400 text-xs font-medium">{course.category}</Text>
            </View>
            <View className="bg-slate-700 px-3 py-1 rounded-full">
              <Text className="text-slate-300 text-xs font-medium">{course.level}</Text>
            </View>
          </View>

          <Text className="text-white text-xl font-bold leading-7">{course.title}</Text>

          <StarRating rating={course.rating} size="md" />

          <View className="flex-row items-center gap-3">
            <Image
              source={{ uri: course.instructor.avatar }}
              className="w-10 h-10 rounded-full"
              contentFit="cover"
              cachePolicy="memory-disk"
            />
            <View>
              <Text className="text-white text-sm font-semibold">{course.instructor.name}</Text>
              <Text className="text-slate-400 text-xs">{course.instructor.location}</Text>
            </View>
          </View>

          <View className="flex-row bg-surface-secondary rounded-2xl overflow-hidden">
            {[
              { label: "Duration", value: course.duration, emoji: "⏱" },
              { label: "Students", value: course.enrolledCount.toLocaleString(), emoji: "👥" },
              { label: "Price", value: `$${course.price.toFixed(0)}`, emoji: "💰" },
            ].map((stat, i) => (
              <View
                key={stat.label}
                className={`flex-1 py-4 items-center ${i < 2 ? "border-r border-surface-tertiary" : ""}`}
              >
                <Text className="text-lg mb-1">{stat.emoji}</Text>
                <Text className="text-white font-bold text-sm">{stat.value}</Text>
                <Text className="text-slate-400 text-xs">{stat.label}</Text>
              </View>
            ))}
          </View>

          <View>
            <Text className="text-white font-bold text-base mb-2">About This Course</Text>
            <Text className="text-slate-400 text-sm leading-6">{course.description}</Text>
          </View>

          {course.tags?.length > 0 && (
            <View>
              <Text className="text-white font-bold text-base mb-2">Topics</Text>
              <View className="flex-row flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <View key={tag} className="bg-surface-secondary px-3 py-1.5 rounded-full">
                    <Text className="text-accent text-xs">{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View className="gap-3 pb-6 pt-2">
            <TouchableOpacity
              onPress={handleEnroll}
              disabled={enrolled || enrolling}
              activeOpacity={0.85}
              className={`rounded-2xl py-4 items-center justify-center ${
                enrolled
                  ? "bg-green-600"
                  : enrolling
                  ? "bg-primary-700"
                  : "bg-primary-500"
              }`}
            >
              {enrolling ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-base">
                  {enrolled ? "✓ Enrolled" : "Enroll Now"}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleWebView}
              activeOpacity={0.85}
              className="rounded-2xl py-4 items-center border border-primary-500"
            >
              <Text className="text-primary-400 font-bold text-base">View Course Content</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
