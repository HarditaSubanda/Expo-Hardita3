// app/_layout.js
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // kita buat header custom sendiri
        animation: "slide_from_right", // animasi transisi
        animationDuration: 400 // durasi transisi (ms)
      }}
    />
  );
}
