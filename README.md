# LearnHub — Mini LMS Mobile App

A production-ready Mini Learning Management System built with React Native Expo, TypeScript, Redux Toolkit, and NativeWind.

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | React Native Expo (SDK 51) |
| Language | TypeScript (strict mode) |
| Navigation | Expo Router (file-based) |
| State Management | Redux Toolkit + redux-persist |
| Styling | NativeWind (Tailwind CSS for RN) |
| Sensitive Storage | Expo SecureStore |
| App Storage | AsyncStorage |
| Forms | React Hook Form + Zod |
| HTTP Client | Axios (with interceptors + retry) |
| Notifications | Expo Notifications |
| Images | Expo Image (with caching) |
| WebView | react-native-webview |

---

## Features

- **Authentication** — Login/Register with JWT tokens in SecureStore, auto-login on restart, token refresh
- **Course Catalog** — Live data from freeapi.app, optimized FlatList, search, pull-to-refresh
- **Bookmarks** — Persistent bookmarks with redux-persist, milestone notification at 5 bookmarks
- **Course Detail** — Full course info, enroll with feedback, bookmark toggle
- **WebView** — Local HTML template with Native↔WebView bidirectional communication
- **Notifications** — Permission request, bookmark milestone alert, 24h inactivity reminder
- **Offline Mode** — NetInfo-powered offline banner, cached state via redux-persist
- **Error Handling** — Retry logic (3 attempts), timeouts, user-friendly messages

---

## Project Structure

```
src/
├── app/                    # Expo Router screens
│   ├── _layout.tsx         # Root layout (Redux Provider + PersistGate)
│   ├── index.tsx           # Auth redirect
│   ├── (auth)/
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (tabs)/
│   │   ├── index.tsx       # Course catalog
│   │   ├── bookmarks.tsx   # Saved courses
│   │   └── profile.tsx     # User profile
│   ├── course/[id].tsx     # Course detail
│   └── webview/[id].tsx    # WebView viewer
├── api/
│   ├── client.ts           # Axios instance + interceptors + retry
│   ├── auth.ts             # Auth endpoints
│   └── courses.ts          # Course endpoints
├── store/
│   ├── index.ts            # Redux store + redux-persist config
│   ├── slices/
│   │   ├── authSlice.ts
│   │   ├── coursesSlice.ts
│   │   ├── bookmarksSlice.ts
│   │   └── preferencesSlice.ts
│   └── selectors/          # Memoized selectors (reselect)
├── components/
│   ├── common/             # SearchBar, OfflineBanner, LoadingSpinner, ErrorState
│   └── course/             # CourseCard (memoized)
├── hooks/
│   ├── useRedux.ts         # Typed dispatch/selector
│   ├── useBookmarks.ts     # Bookmark logic + notifications
│   └── useNetworkStatus.ts # NetInfo hook
├── types/                  # All TypeScript interfaces
├── utils/
│   ├── secureStorage.ts    # SecureStore wrapper
│   ├── notifications.ts    # Expo Notifications helpers
│   └── transformers.ts     # API → App data transformers
├── constants/              # API endpoints, storage keys, thresholds
└── assets/html/            # Local HTML for WebView
```

---

## Setup

### Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- EAS CLI (for builds): `npm install -g eas-cli`

### Installation

```bash
git clone <your-repo-url>
cd mini-lms
npm install
```

### Environment Variables

No `.env` file required. The API base URL is configured in:
```
src/constants/index.ts → API_BASE_URL = "https://api.freeapi.app"
```

### Run

```bash
# Start dev server
npx expo start

# Android
npx expo start --android

# iOS
npx expo start --ios
```

### Build APK (Android)

```bash
# Configure EAS
eas build:configure

# Build preview APK
eas build --platform android --profile preview
```

Add to `eas.json`:
```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

---

## API

Base: `https://api.freeapi.app`

| Endpoint | Usage |
|---|---|
| `POST /api/v1/users/login` | Login |
| `POST /api/v1/users/register` | Register |
| `POST /api/v1/users/logout` | Logout |
| `POST /api/v1/users/refresh-token` | Refresh JWT |
| `GET /api/v1/users/current-user` | Get profile |
| `GET /api/v1/public/randomusers` | Instructors |
| `GET /api/v1/public/randomproducts` | Courses |

---

## Architecture Decisions

1. **Redux Toolkit** — Chosen for predictable state, DevTools support, and built-in Immer for immutable updates
2. **redux-persist** — Persists bookmarks, preferences, and enrolled courses across app restarts
3. **SecureStore** — Tokens never touch AsyncStorage; always in encrypted secure storage
4. **Memoized selectors** — `createSelector` prevents unnecessary re-renders from derived state
5. **FlatList optimization** — `removeClippedSubviews`, `maxToRenderPerBatch`, `initialNumToRender` tuned for smooth scrolling
6. **Retry logic** — Exponential backoff (1s, 2s, 3s) for network/server errors only; 4xx errors fail immediately
7. **Local HTML** — WebView loads local HTML template (no network dependency), injects course data via `postMessage`

---

## Known Limitations

- Profile avatar upload requires multipart support; currently UI-only
- Infinite scroll not implemented (single-page fetch from API)
- No biometric auth (can be added via `expo-local-authentication`)
- WebView content is a local template; real LMS would stream content from a CDN

---

## Test Credentials

Use the [freeapi.app](https://api.freeapi.app) registration endpoint or:
- Register a new account in the app
- API supports any valid email format
