import React, { useRef, useCallback, useMemo, useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView, WebViewMessageEvent } from "react-native-webview";
import { router, useLocalSearchParams } from "expo-router";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { selectAllCourses, selectSelectedCourse } from "@/store/selectors";
import { enrollCourse } from "@/store/slices/coursesSlice";
import type { WebViewMessage } from "@/types";

const HTML_SOURCE = require("../../assets/html/course-content.html");

export default function CourseWebViewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const selectedCourse = useAppSelector(selectSelectedCourse);
  const allCourses = useAppSelector(selectAllCourses);
  const webViewRef = useRef<WebView>(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const routeCourseId = typeof id === "string" ? id : "";

  const course = useMemo(() => {
    if (selectedCourse?.id === routeCourseId) return selectedCourse;
    return allCourses.find((item) => item.id === routeCourseId) ?? null;
  }, [selectedCourse, allCourses, routeCourseId]);

  const sendCourseData = useCallback(() => {
    if (!course || !webViewRef.current) return;
    const message = JSON.stringify({
      type: "INIT_COURSE",
      payload: {
        ...course,
        isEnrolled: false,
      },
    });
    webViewRef.current.injectJavaScript(`
      (function() {
        var event = new MessageEvent('message', { data: ${JSON.stringify(message)} });
        window.dispatchEvent(event);
      })();
      true;
    `);
  }, [course]);

  const handleMessage = useCallback(
    (event: WebViewMessageEvent) => {
      try {
        const msg: WebViewMessage = JSON.parse(event.nativeEvent.data);
        if (msg.type === "ENROLL_COURSE" && course) {
          dispatch(enrollCourse(course.id));
        }
      } catch {
        // ignore malformed messages
      }
    },
    [dispatch, course]
  );

  const handleLoad = useCallback(() => {
    setLoading(false);
    setHasError(false);
    setTimeout(sendCourseData, 300);
  }, [sendCourseData]);

  const handleError = useCallback(() => {
    setLoading(false);
    setHasError(true);
  }, []);

  const handleRetry = useCallback(() => {
    setRetryKey((k) => k + 1);
    setHasError(false);
    setLoading(true);
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <View className="flex-row items-center px-4 py-3 bg-surface-secondary border-b border-surface-tertiary gap-4">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-9 h-9 rounded-full bg-surface items-center justify-center"
          activeOpacity={0.8}
        >
          <Text className="text-white text-sm">✕</Text>
        </TouchableOpacity>
        <Text className="text-white font-semibold text-base flex-1" numberOfLines={1}>
          {course?.title ?? "Course Content"}
        </Text>
        {loading && <ActivityIndicator size="small" color="#6366f1" />}
      </View>

      {hasError ? (
        <View className="flex-1 items-center justify-center gap-4 px-8">
          <Text className="text-4xl">🌐</Text>
          <Text className="text-white font-semibold text-lg text-center">
            Content unavailable
          </Text>
          <Text className="text-slate-400 text-sm text-center">
            We couldn't load the course content. Please try again.
          </Text>
          <TouchableOpacity
            onPress={handleRetry}
            className="bg-primary-500 px-6 py-3 rounded-xl"
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold">Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <WebView
          key={retryKey}
          ref={webViewRef}
          source={HTML_SOURCE}
          onLoad={handleLoad}
          onError={handleError}
          onMessage={handleMessage}
          javaScriptEnabled
          domStorageEnabled
          startInLoadingState={false}
          style={{ flex: 1, backgroundColor: "#0f172a" }}
          originWhitelist={["*"]}
          onShouldStartLoadWithRequest={() => true}
        />
      )}
    </SafeAreaView>
  );
}
