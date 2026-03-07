import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { logoutThunk } from "@/store/slices/authSlice";
import {
  selectCurrentUser,
  selectBookmarkCount,
  selectEnrolledIds,
  selectTheme,
  selectNotificationsEnabled,
} from "@/store/selectors";
import { setTheme } from "@/store/slices/preferencesSlice";
import { OfflineBanner } from "@/components/common/OfflineBanner";
import { Sentry } from "@/lib/sentry";
import * as AppIcon from "expo-quick-actions/icon";
import { getSavedAppIcon, setAndPersistAppIcon } from "@/utils/appIcon";

export default function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const bookmarkCount = useAppSelector(selectBookmarkCount);
  const enrolledIds = useAppSelector(selectEnrolledIds);
  const theme = useAppSelector(selectTheme);
  const notificationsEnabled = useAppSelector(selectNotificationsEnabled);
  const [loggingOut, setLoggingOut] = useState(false);
  const [currentIcon, setCurrentIcon] = useState<string>("default");

  const iconOptions: Array<{ label: string; value: string }> = [
    { label: "Classic", value: "logo_classic" },
    { label: "Alt", value: "logo_alt" },
    { label: "Pro", value: "logo_pro" },
  ];

  useEffect(() => {
    getSavedAppIcon()
      .then((icon) => {
        if (icon) setCurrentIcon(icon);
      })
      .catch(() => {});
  }, []);

  const handleLogout = useCallback(() => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          setLoggingOut(true);
          await dispatch(logoutThunk());
          router.replace("/(auth)/login");
        },
      },
    ]);
  }, [dispatch]);

  const stats = [
    { label: "Enrolled", value: enrolledIds.length, emoji: "🎓" },
    { label: "Bookmarked", value: bookmarkCount, emoji: "🔖" },
    { label: "Completed", value: 0, emoji: "✅" },
  ];

  const themes: Array<{ label: string; value: typeof theme }> = [
    { label: "System", value: "system" },
    { label: "Light", value: "light" },
    { label: "Dark", value: "dark" },
  ];

  const handleChangeIcon = useCallback(async (icon: string) => {
    if (!AppIcon.isSupported || !AppIcon.setIcon) {
      Alert.alert(
        "Not supported",
        "Dynamic icon change is not supported in Expo Go. Use a development build."
      );
      return;
    }

    try {
      const didApply = await setAndPersistAppIcon(icon);
      if (!didApply) {
        Alert.alert("Failed", "Could not change app icon.");
        return;
      }
      setCurrentIcon(icon);
      Alert.alert("Icon changed", `App logo switched to ${icon}.`);
    } catch (error) {
      Sentry.captureException(error);
      Alert.alert("Failed", "Could not change app icon.");
    }
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <OfflineBanner />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <View className="px-6 pt-6 pb-4">
          <Text className="text-white text-2xl font-bold">Profile</Text>
        </View>

        <View className="mx-6 bg-surface-secondary rounded-3xl p-6 mb-6">
          <View className="items-center gap-3 mb-6">
            <View className="relative">
              {user?.avatar?.url ? (
                <Image
                  source={{ uri: user.avatar.url }}
                  className="w-24 h-24 rounded-full"
                  contentFit="cover"
                  cachePolicy="memory-disk"
                />
              ) : (
                <View className="w-24 h-24 rounded-full bg-primary-700 items-center justify-center">
                  <Text className="text-white text-3xl font-bold">
                    {user?.username?.charAt(0).toUpperCase() || "U"}
                  </Text>
                </View>
              )}
            </View>
            <View className="items-center">
              <Text className="text-white text-xl font-bold">{user?.username}</Text>
              <Text className="text-slate-400 text-sm">{user?.email}</Text>
            </View>
          </View>

          <View className="flex-row justify-around">
            {stats.map((stat) => (
              <View key={stat.label} className="items-center gap-1">
                <Text className="text-2xl">{stat.emoji}</Text>
                <Text className="text-white text-xl font-bold">{stat.value}</Text>
                <Text className="text-slate-400 text-xs">{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mx-6 bg-surface-secondary rounded-2xl p-5 mb-4">
          <Text className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Appearance
          </Text>
          <View className="flex-row gap-3">
            {themes.map((t) => (
              <TouchableOpacity
                key={t.value}
                onPress={() => dispatch(setTheme(t.value))}
                className={`flex-1 py-3 rounded-xl items-center border ${
                  theme === t.value
                    ? "bg-primary-500 border-primary-400"
                    : "bg-surface border-surface-tertiary"
                }`}
                activeOpacity={0.7}
              >
                <Text className={`text-sm font-medium ${theme === t.value ? "text-white" : "text-slate-400"}`}>
                  {t.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="mx-6 bg-surface-secondary rounded-2xl p-5 mb-6">
          <Text className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Preferences
          </Text>
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-white text-sm font-medium">Notifications</Text>
              <Text className="text-slate-400 text-xs mt-0.5">
                {notificationsEnabled ? "Enabled" : "Disabled in system settings"}
              </Text>
            </View>
            <View className={`w-10 h-5 rounded-full ${notificationsEnabled ? "bg-primary-500" : "bg-slate-600"} items-end px-0.5 justify-center`}>
              <View className={`w-4 h-4 rounded-full bg-white ${notificationsEnabled ? "" : "mr-auto ml-0.5"}`} />
            </View>
          </View>
        </View>

        <View className="mx-6 bg-surface-secondary rounded-2xl p-5 mb-6">
          <Text className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4">
            App Logo
          </Text>
          <Text className="text-slate-400 text-xs leading-5 mb-3">
            Choose one of the 3 test logos. On Android, app may relaunch after change.
          </Text>
          <View className="gap-2">
            {iconOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                onPress={() => handleChangeIcon(option.value)}
                activeOpacity={0.85}
                className={`py-3 rounded-xl items-center border ${
                  currentIcon === option.value
                    ? "bg-emerald-500/30 border-emerald-400"
                    : "bg-surface border-surface-tertiary"
                }`}
              >
                <Text className="text-white font-semibold">Use {option.label} Logo</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text className="text-slate-300 text-xs mt-3">
            Current selection: <Text className="text-white">{currentIcon}</Text>
          </Text>
        </View>

        <View className="mx-6">
          <TouchableOpacity
            onPress={handleLogout}
            disabled={loggingOut}
            activeOpacity={0.85}
            className="bg-red-500/20 border border-red-500/40 rounded-2xl py-4 items-center"
          >
            {loggingOut ? (
              <ActivityIndicator color="#ef4444" />
            ) : (
              <Text className="text-red-400 font-semibold text-base">Sign Out</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
