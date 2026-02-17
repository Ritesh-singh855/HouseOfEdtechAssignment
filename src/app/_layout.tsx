import React from "react";
import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { StatusBar } from "expo-status-bar";
import { store, persistor } from "@/store";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingSpinner fullScreen message="Starting up..." />} persistor={persistor}>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#0f172a" } }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="course/[id]" options={{ animation: "slide_from_right" }} />
          <Stack.Screen name="webview/[id]" options={{ animation: "slide_from_bottom" }} />
        </Stack>
      </PersistGate>
    </Provider>
  );
}