# Recipe Keeper – React Native Firebase App

A bare React Native CLI mobile app to save, search, and manage personal recipes with secure auth and cooking checklist mode.

**Portfolio MVP** | **TypeScript + Redux Toolkit** | **Firebase Auth / Firestore**
**Jest + Detox tested** | **iOS & Android**

## Features

- **Authentication**: Email/password login, signup, password reset (Firebase Auth)
- **Session Persistence**: AsyncStorage + Redux + Firebase token refresh
- **Recipe CRUD**: Create, read, update, delete personal recipes (Firestore)
- **Searchable List**: Filter by title or ingredients
- **Swipe-to-Delete**: Delete recipes from home screen
- **Checklist Mode**: Toggle ingredients with `CheckBox` (React Native Elements)
- **Stack Navigation**: Auth → Home → Detail / Edit

## Tech Stack

- **Framework**: React Native CLI + TypeScript
- **State**: Redux Toolkit (auth & recipe slices with async thunks)
- **UI**: React Native Elements (Material Design)
- **Backend**: Firebase (Auth + Firestore)
- **Testing**: Jest (unit), Detox (E2E)
- **Offline**: AsyncStorage caching + Firestore sync

## Setup & Run

### 1. Prerequisites

- Node.js ≥ 18
- Xcode (iOS) or Android Studio (Android)
- Firebase project with Android & iOS apps registered

### 2. Install Dependencies

```bash
npm install
```

## Run the App

- **npm start or yarn start**
- **ios: npx react-native run-ios**
- **android: npx react-native run-android**

## Testing
<!-- jests -->
npm test

<!-- detox -->
npm run e2e:build:ios
npm run e2e:ios

## project structure

src/
├── screens/          # Auth, Home, RecipeDetail, AddEdit
├── components/       # RecipeCard, SearchBar, AuthForm
├── store/            # Redux slices (auth, recipes)
├── services/         # Firebase API wrappers
├── navigation/       # Stack navigator
└── utils/            # Helpers (e.g., types)
