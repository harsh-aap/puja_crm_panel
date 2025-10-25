"use client";

import { useTheme } from "@/lib/theme-context";

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  return (
      <>
      This is the home section here 
      </>
  );
}
