import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { NOTIFICATION_IDS, INACTIVITY_HOURS } from "@/constants";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
    });
  }

  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === "granted") return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
}

export async function scheduleBookmarkNotification(): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(
    NOTIFICATION_IDS.BOOKMARK_MILESTONE
  );

  await Notifications.scheduleNotificationAsync({
    identifier: NOTIFICATION_IDS.BOOKMARK_MILESTONE,
    content: {
      title: "You're building a great library! 📚",
      body: "You've bookmarked 5 courses. Ready to start learning?",
      data: { type: "bookmark_milestone" },
    },
    trigger: null,
  });
}

export async function scheduleInactivityReminder(): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(
    NOTIFICATION_IDS.INACTIVITY_REMINDER
  );

  await Notifications.scheduleNotificationAsync({
    identifier: NOTIFICATION_IDS.INACTIVITY_REMINDER,
    content: {
      title: "We miss you! 👋",
      body: "You haven't learned anything in 24 hours. Jump back in!",
      data: { type: "inactivity_reminder" },
    },
    trigger: {
      seconds: INACTIVITY_HOURS * 60 * 60,
      repeats: false,
    } as Notifications.TimeIntervalTriggerInput,
  });
}

export async function cancelInactivityReminder(): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(
    NOTIFICATION_IDS.INACTIVITY_REMINDER
  );
}
