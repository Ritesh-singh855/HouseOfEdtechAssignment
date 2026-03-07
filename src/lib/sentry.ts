import * as Sentry from "@sentry/react-native";

const dsn = process.env.EXPO_PUBLIC_SENTRY_DSN ?? "";

Sentry.init({
  dsn,
  enabled: Boolean(dsn),
  debug: __DEV__,
  tracesSampleRate: 1.0,
  environment: __DEV__ ? "development" : "production",
});

export { Sentry, dsn as sentryDsn };
