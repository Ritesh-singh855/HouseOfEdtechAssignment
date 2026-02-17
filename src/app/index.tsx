import { Redirect } from "expo-router";
import { useAppSelector } from "@/hooks/useRedux";
import { selectIsAuthenticated } from "@/store/selectors";

export default function Index() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  return <Redirect href={isAuthenticated ? "/(tabs)" : "/(auth)/login"} />;
}
