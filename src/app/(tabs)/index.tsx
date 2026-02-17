import React, { useCallback } from "react";
import { View, Text, FlatList, RefreshControl, ListRenderItem } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { fetchCoursesThunk, setSearchQuery, setRefreshing } from "@/store/slices/coursesSlice";
import {
  selectFilteredCourses,
  selectCoursesLoading,
  selectCoursesError,
  selectSearchQuery,
} from "@/store/selectors";
import { CourseCard } from "@/components/course/CourseCard";
import { SearchBar } from "@/components/common/SearchBar";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { ErrorState } from "@/components/common/ErrorState";
import { OfflineBanner } from "@/components/common/OfflineBanner";
import type { Course } from "@/types";

export default function CoursesScreen() {
  const dispatch = useAppDispatch();
  const courses = useAppSelector(selectFilteredCourses);
  const loading = useAppSelector(selectCoursesLoading);
  const error = useAppSelector(selectCoursesError);
  const searchQuery = useAppSelector(selectSearchQuery);

  const handleRefresh = useCallback(() => {
    dispatch(setRefreshing(true));
    dispatch(fetchCoursesThunk());
  }, [dispatch]);

  const handleSearch = useCallback(
    (text: string) => dispatch(setSearchQuery(text)),
    [dispatch]
  );

  const handleRetry = useCallback(
    () => dispatch(fetchCoursesThunk()),
    [dispatch]
  );

  const renderItem: ListRenderItem<Course> = useCallback(
    ({ item }) => <CourseCard course={item} />,
    []
  );

  const keyExtractor = useCallback((item: Course) => item.id, []);

  if (loading)
    return <LoadingSpinner fullScreen message="Loading courses" />;

  if (error && courses.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <OfflineBanner />
        <ErrorState message={error} onRetry={handleRetry} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <OfflineBanner />

      <FlatList
        data={courses}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 24,
        }}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews
        maxToRenderPerBatch={8}
        windowSize={10}
        initialNumToRender={6}
        updateCellsBatchingPeriod={50}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={handleRefresh}
            tintColor="#111"
            colors={["#111"]}
          />
        }
        ListHeaderComponent={
          <View className="pt-8 pb-6 gap-6">
            <View className="gap-1">
              <Text className="text-black text-2xl font-semibold">
                Courses
              </Text>

              <Text className="text-neutral-500 text-sm">
                {courses.length} course{courses.length !== 1 ? "s" : ""} available
              </Text>
            </View>

            <SearchBar
              value={searchQuery}
              onChangeText={handleSearch}
            />
          </View>
        }
        ListEmptyComponent={
          <View className="items-center justify-center py-24 gap-2">
            <Text className="text-neutral-800 text-base">
              No courses found
            </Text>
            <Text className="text-neutral-400 text-sm text-center">
              Try a different search term
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
