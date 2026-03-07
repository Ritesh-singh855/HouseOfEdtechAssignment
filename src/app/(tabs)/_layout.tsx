import React, { useEffect } from "react";
import { Tabs } from "expo-router";
import { Text } from "react-native";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { selectIsAuthenticated } from "@/store/selectors";
import { updateLastActive } from "@/store/slices/preferencesSlice";
import { fetchCoursesThunk } from "@/store/slices/coursesSlice";
import {
  requestNotificationPermissions,
  scheduleInactivityReminder,
  cancelInactivityReminder,
} from "@/utils/notifications";
import { setNotificationsEnabled } from "@/store/slices/preferencesSlice";
import { AppState, AppStateStatus } from "react-native";

function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{emoji}</Text>;
}

export default function TabsLayout() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) return;

    dispatch(fetchCoursesThunk());
    dispatch(updateLastActive());

    requestNotificationPermissions().then((granted) => {
      dispatch(setNotificationsEnabled(granted));
      if (granted) scheduleInactivityReminder();
    });

    const sub = AppState.addEventListener("change", (state: AppStateStatus) => {
      if (state === "active") {
        dispatch(updateLastActive());
        cancelInactivityReminder();
        scheduleInactivityReminder();
      }
    });

    return () => sub.remove();
  }, [isAuthenticated, dispatch]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#1e293b",
          borderTopColor: "#334155",
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: "#6366f1",
        tabBarInactiveTintColor: "#64748b",
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Courses",
          tabBarIcon: ({ focused }) => <TabIcon emoji="🎓" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="bookmarks"
        options={{
          title: "Saved",
          tabBarIcon: ({ focused }) => <TabIcon emoji="🔖" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => <TabIcon emoji="👤" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ focused }) => <TabIcon emoji="🐞" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
