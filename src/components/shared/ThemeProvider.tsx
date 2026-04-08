import { createContext, useContext, useEffect, useState } from "react";
import { Theme, useTheme as useAppTheme } from "@/hooks/useTheme";

type ThemeProviderProps = {
  children: React.ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { theme, setTheme } = useAppTheme();

  return (
    <div className="contents">
      {children}
    </div>
  );
}
