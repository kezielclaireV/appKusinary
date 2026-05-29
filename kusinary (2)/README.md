# 🇵🇭 Kusinary — Filipino Recipe Companion App (Mobile)

Welcome to **Kusinary**, a minimalist, high-fidelity Filipino recipe application designed specifically for mobile devices. 

This repository contains the complete cross-platform mobile app codebase built using **React**, **Vite**, **TypeScript**, and **Tailwind CSS**. It is fully ready to be opened, run, and developed live inside **VS Code**.

---

## 📱 Features Implemented

*   **Premium Minimalist Mobile UI**: Wrapped in a high-fidelity interactive physical smartphone shell simulating a true iOS/Android environment (complete with a status bar, 5G signals, dynamic clock, battery life, interactive notch, and physical home indicator).
*   **Filipino Cuisine Prioritization**: The Home feed automatically sorts and prioritizes traditional Filipino classic recipes while allowing easy exploration. 
*   **Interactive Ingredients Checklist**: Tapping any ingredient checkbox strikes through the item and transforms the list icon into a green checkmark indicating successful collection.
*   **Custom Recipe Uploader**: A prominent Floating Action Button (FAB) lets you instantly publish custom recipes (custom ingredients, preparation steps, name, category, and cover image) directly onto the Home page feed.
*   **Personalization & Profile Settings**: A comprehensive Profile hub featuring culinary filters (Vegan, Gluten-Free), interactive recipe count trackers, and a security panel.
*   **Recently Viewed Logger History**: Tracks and groups recipes you have viewed, organized elegantly by relative day groups.

---

## 🛠️ How to Run and Preview in VS Code

You can run this mobile application instantly within your VS Code editor. Follow the options below to get set up:

### Step 1: Open in VS Code
1. Open **VS Code** on your computer.
2. Select **File > Open Folder...** and choose this project's root folder.

### Step 2: Install Dependencies
Open your VS Code Integrated Terminal (`Ctrl + `` or `Cmd + ``) and run:
```bash
npm install
```

### Step 3: Start the Development Server
Launch the local development environment:
```bash
npm run dev
```
The server will boot up instantly, usually on `http://localhost:3000`.

### Step 4: Preview Live inside VS Code
To view the mobile app without leaving VS Code, you can use any of the following professional developer workflows:

1.  **VS Code Simple Browser (Built-in)**:
    *   Press `Ctrl + Shift + P` (or `Cmd + Shift + P` on Mac) to open the Command Palette.
    *   Search and select: **`Simple Browser: Show`**.
    *   Enter your development server address: `http://localhost:3000`.
    *   The app will open as an interactive simulator tab right inside your editing workspace!

2.  **Live Preview Extension by Microsoft**:
    *   Install the **`Live Preview`** extension from the VS Code Marketplace.
    *   Right-click `index.html` in the file explorer and click **`Live Preview: Show Preview`**.
    *   This provides a fast, hot-reloading browser pane alongside your code.

---

## 🚀 Porting to Native iOS & Android (Using Capacitor)

This React/Vite codebase is fully compatible with **Capacitor**—the modern cross-platform runtime that encapsulates web apps into high-performing, native mobile apps.

To run this as a native app on iOS/Android emulators directly from VS Code:

### 1. Install Capacitor packages:
```bash
npm install @capacitor/core @capacitor/cli
```

### 2. Initialize Capacitor:
```bash
npx cap init Kusinary com.kusinary.app --web-dir=dist
```

### 3. Add mobile platforms:
For Android:
```bash
npm install @capacitor/android
npx cap add android
```
For iOS:
```bash
npm install @capacitor/ios
npx cap add ios
```

### 4. Build and sync:
Every time you make edits to your code, run:
```bash
npm run build
npx cap sync
```

### 5. Open and Run in VS Code or Emulator:
To open the native mobile project in Android Studio or Xcode:
```bash
npx cap open android
# OR
npx cap open ios
```
*   From Android Studio/Xcode, click **Run** to launch Kusinary directly on your physical device, Android Emulator, or iOS Simulator!

---

## 📁 Codebase Architecture

```text
├── src/
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Core mobile application state & screen controller
│   ├── types.ts           # Unified TypeScript definitions (Recipe, Ingredient, UserState)
│   ├── recipesData.ts     # Authentic pre-loaded Filipino dish collection
│   └── index.css          # Global Tailwind CSS configurations and base styles
├── index.html             # Single-page wrapper
├── package.json           # Scripts and applet dependencies
└── vite.config.ts         # Vite configuration and Tailwind bundler
```
