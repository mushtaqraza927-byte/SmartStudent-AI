import { useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";

export type Theme = "dark" | "light" | "system";

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<Theme>("ss_settings_theme", "system");

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
      
      // We want to default to dark if not set
      root.classList.add(systemTheme || "dark");
      return;
    }

    root.classList.add(theme);
  }, [theme]);

  return { theme, setTheme };
}
