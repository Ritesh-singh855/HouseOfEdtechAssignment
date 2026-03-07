import AsyncStorage from "@react-native-async-storage/async-storage";
import * as AppIcon from "expo-quick-actions/icon";

const APP_ICON_STORAGE_KEY = "selected_app_icon";

function normalizeIconName(icon: string | null | undefined): string | null {
  if (!icon) return null;
  if (icon === "logoClassic") return "logo_classic";
  if (icon === "logoAlt") return "logo_alt";
  if (icon === "logoPro") return "logo_pro";
  return icon === "Default" ? null : icon;
}

export async function getSavedAppIcon(): Promise<string | null> {
  try {
    return normalizeIconName(await AsyncStorage.getItem(APP_ICON_STORAGE_KEY));
  } catch {
    return null;
  }
}

export async function setAndPersistAppIcon(icon: string | null): Promise<boolean> {
  if (!AppIcon.isSupported || !AppIcon.setIcon) return false;
  try {
    // On Android, setIcon can close the app immediately.
    // Persist first so the choice survives process termination.
    const normalized = normalizeIconName(icon);
    await AsyncStorage.setItem(APP_ICON_STORAGE_KEY, normalized ?? "");
    await AppIcon.setIcon(normalized);
    return true;
  } catch {
    return false;
  }
}

export async function syncSavedAppIconOnLaunch(): Promise<void> {
  if (!AppIcon.isSupported || !AppIcon.setIcon || !AppIcon.getIcon) return;

  try {
    const [saved, current] = await Promise.all([
      getSavedAppIcon(),
      AppIcon.getIcon(),
    ]);

    const currentIcon = normalizeIconName(current);
    if (saved !== currentIcon) {
      await AppIcon.setIcon(saved);
    }
  } catch {
    // Ignore sync failures to avoid blocking app startup.
  }
}
