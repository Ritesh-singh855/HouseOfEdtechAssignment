import React, { useCallback } from "react";
import { View, Text, FlatList, ListRenderItem } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppSelector } from "@/hooks/useRedux";
import { selectBookmarkedCourses, selectBookmarkCount } from "@/store/selectors";
import { CourseCard } from "@/components/course/CourseCard";
import { OfflineBanner } from "@/components/common/OfflineBanner";
import type { Course } from "@/types";

export default function BookmarksScreen() {
  const bookmarkedCourses = useAppSelector(selectBookmarkedCourses);
  const count = useAppSelector(selectBookmarkCount);

  const renderItem: ListRenderItem<Course> = useCallback(
    ({ item }) => <CourseCard course={item} />,
    []
  );

  const keyExtractor = useCallback((item: Course) => item.id, []);

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <OfflineBanner />
      <FlatList
        data={bookmarkedCourses}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16, flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews
        maxToRenderPerBatch={6}
        initialNumToRender={4}
        ListHeaderComponent={
          <View className="pt-6 pb-4">
            <Text className="text-white text-2xl font-bold">Saved Courses</Text>
            <Text className="text-slate-400 text-sm mt-1">
              {count} course{count !== 1 ? "s" : ""} bookmarked
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-24 gap-4">
            <Text className="text-6xl">📑</Text>
            <Text className="text-white font-semibold text-lg">No bookmarks yet</Text>
            <Text className="text-slate-400 text-sm text-center leading-5 px-8">
              Tap the bookmark icon on any course to save it for later
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
