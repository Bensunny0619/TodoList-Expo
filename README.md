# React Native To-Do App

A **simple, persistent To-Do mobile application** built with **React Native** and **Expo**. The app allows users to add, manage, complete, and delete tasks with a clean, modern UI. All tasks are stored locally using AsyncStorage, so they remain saved even after the app is closed.

---

## ✨ Features
- ➕ Add new tasks with **title** and optional **description**
- ✅ Mark tasks as **completed** or undo them
- 🗑️ Delete tasks with confirmation
- 💾 Persistent storage using **AsyncStorage**
- 🎨 Clean, professional UI with modern styling
- 📱 Floating action button for quick task creation
- 📂 Organized codebase with modular logic

---

## 📂 Project Structure
```
TodoApp/
│
├── App.js                # Main application logic
├── package.json          # Project dependencies
├── assets/               # Images, icons, fonts (optional)
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
```

### 2. Install dependencies
```bash
npm install
# or
yarn install
```

### 3. Start the development server
```bash
npx expo start
```

Scan the QR code with your Expo Go app (iOS/Android) to preview the app.

---

## 🛠️ Build APK (Android)

We use **Expo Application Services (EAS)** to build APKs.

### Install EAS CLI
```bash
npm install -g eas-cli
# or
yarn global add eas-cli
```

### Log in to Expo
```bash
eas login
```

### Configure project
```bash
eas build:configure
```

### Build an APK
```bash
eas build -p android --profile preview --local
```

- `-p android` → build for Android.
- `--profile preview` → use the preview profile in `eas.json`.
- `--local` → build on your machine (requires Android Studio/Gradle). If you skip it, Expo builds in the cloud.

👉 You can also define a custom profile in `eas.json` for APK builds.

---

## 📖 How It Works
1. **Home Screen:** Shows all saved tasks.
   - If no tasks → empty state message.
2. **Add Task Modal:** Floating **+ button** opens modal to enter task title & description.
3. **Task Item:**
   - Tap checkbox to mark complete/incomplete.
   - Tap delete icon → confirm delete.
4. **Persistence:** All tasks saved automatically in **AsyncStorage**.

---

## 📦 Dependencies
- **react-native** – Core framework
- **expo** – Development platform
- **@react-native-async-storage/async-storage** – Persistent storage
- **@expo/vector-icons** – Icons (MaterialIcons)
- **eas-cli** – For building APKs and publishing

---

## 🎨 Styling
- Built with `StyleSheet` from React Native
- Light background with clear task cards
- ✅ Green highlights for completed tasks
- 🗑️ Red highlights for delete actions
- Floating Action Button (FAB) for adding tasks

---
