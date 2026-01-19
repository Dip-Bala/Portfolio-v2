"use client";

import { useTheme } from "next-themes";
import SwitchIcon from "@/app/assets/switch.svg";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);


  // Prevent hydration mismatch
  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="
        relative flex items-center justify-center
        w-16 h-16
        rounded-full
        transition
        hover:scale-110
      "
    >
      <SwitchIcon
        className={`
          w-16 h-16
          transition-all duration-300 ease-out cursor-pointer
          ${
            isDark
              ? "rotate-180 translate-x-1 stroke-black fill-lime-400 stroke-1"
              : "rotate-0 translate-x-0 text-[var(--text-secondary)]"
          }
        `}
      />
    </button>
  );
}
