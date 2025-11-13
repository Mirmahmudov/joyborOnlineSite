// ./app/components/ThemeToggle.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // SSR vaqtida hech narsa ko'rsatmaslik
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <>
      <div className="flex flex-col items-center gap-3">
        {/* <ThemeToggleButton
          theme={currentTheme}
          onClick={handleThemeToggle}
          variant="circle-blur"
          
          start="top-right"
        /> */}
        {/* <div className="text-center">
          <span className="text-xs font-medium">Circle Blur</span>
          <p className="text-xs text-muted-foreground">Soft-edge circle</p>
        </div> */}
      </div>
      <button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="p-2 border rounded cursor-pointer"
      >
        {theme === "light" ? " Dark" : " Light"}
      </button>
    </>
  );
}
