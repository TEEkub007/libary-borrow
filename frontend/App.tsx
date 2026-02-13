import { registerRootComponent } from 'expo';
import { ExpoRoot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import './global.css';

// The context is defined by the file system.
// This is used by the 'expo-router/entry' but keeping App.tsx as a reference.
export default function App() {
  const ctx = require.context('./app');
  return (
    <>
      <ExpoRoot context={ctx} />
      <StatusBar style="auto" />
    </>
  );
}

// If using expo-router/entry in package.json, this file is bypassed.
// However, if you use this as your main entry, it will work correctly.
registerRootComponent(App);
