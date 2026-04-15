import { Stack } from "expo-router";
// ─── WAG TANGGALIN PARA D NA BUMALIK UNG INTRO NA MAY ARROW  ─────────
export default function IntroLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // Ito ang papatay sa white bar sa loob ng intro folder
      }}
    />
  );
}
