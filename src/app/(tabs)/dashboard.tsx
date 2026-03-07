import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OfflineBanner } from "@/components/common/OfflineBanner";
import { Sentry, sentryDsn } from "@/lib/sentry";

type CrashLog = {
  id: string;
  title: string;
  at: string;
};

export default function DashboardScreen() {
  const [logs, setLogs] = useState<CrashLog[]>([]);
  const isConfigured = Boolean(sentryDsn);

  const addLog = (id: string, title: string) => {
    setLogs((prev) => [
      {
        id,
        title,
        at: new Date().toLocaleString(),
      },
      ...prev,
    ]);
  };

  const triggerHandledCrash = () => {
    const eventId = Sentry.captureException(
      new Error("Fake Crash 1: Handled exception from Dashboard screen")
    );
    addLog(eventId, "Handled exception sent");
    Alert.alert("Sent", `Handled test crash captured.\nEvent ID: ${eventId}`);
  };

  const triggerUnhandledCrash = () => {
    const preEventId = Sentry.captureException(
      new Error("Fake Crash 2: About to throw unhandled exception")
    );
    addLog(preEventId, "Pre-crash event sent");

    setTimeout(() => {
      throw new Error("Fake Crash 2: Unhandled crash from Dashboard screen");
    }, 250);
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <OfflineBanner />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <Text className="text-white text-2xl font-bold">Crash Dashboard</Text>
        <Text className="text-slate-400 mt-2 text-sm leading-5">
          Use the buttons below to send fake crashes to Sentry and verify your setup.
        </Text>

        <View
          className={`mt-5 p-4 rounded-xl border ${
            isConfigured
              ? "bg-emerald-500/10 border-emerald-500/30"
              : "bg-amber-500/10 border-amber-500/30"
          }`}
        >
          <Text className="text-white font-semibold">
            Sentry DSN: {isConfigured ? "Configured" : "Missing"}
          </Text>
          {!isConfigured && (
            <Text className="text-amber-200 text-xs mt-1 leading-5">
              Add EXPO_PUBLIC_SENTRY_DSN in your env before testing dashboard events.
            </Text>
          )}
        </View>

        <View className="mt-6 gap-3">
          <Text className="text-white font-semibold text-base mb-1">Sentry Crash Tests</Text>
          <TouchableOpacity
            onPress={triggerHandledCrash}
            activeOpacity={0.85}
            className="bg-primary-500 py-4 rounded-xl items-center"
          >
            <Text className="text-white font-semibold">Fake Crash 1 (Handled)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={triggerUnhandledCrash}
            activeOpacity={0.85}
            className="bg-red-500/80 py-4 rounded-xl items-center"
          >
            <Text className="text-white font-semibold">Fake Crash 2 (Unhandled)</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-8">
          <Text className="text-white font-semibold text-base">Captured Event IDs</Text>
          {logs.length === 0 ? (
            <Text className="text-slate-400 text-sm mt-2">No test events captured yet.</Text>
          ) : (
            <View className="mt-3 gap-2">
              {logs.map((log) => (
                <View key={`${log.id}-${log.at}`} className="bg-surface-secondary p-3 rounded-lg">
                  <Text className="text-white text-sm font-medium">{log.title}</Text>
                  <Text className="text-slate-400 text-xs mt-1">Event: {log.id}</Text>
                  <Text className="text-slate-500 text-xs mt-1">{log.at}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
