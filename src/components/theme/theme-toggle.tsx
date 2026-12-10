"use client";

import { Button } from "@/components/ui/button";
import { useTheme, type Theme } from "@/lib/theme/theme-provider";

const NEXT_THEME: Record<Theme, Theme> = {
  light: "dark",
  dark: "system",
  system: "light",
};

const THEME_LABEL: Record<Theme, string> = {
  light: "Claro",
  dark: "Escuro",
  system: "Sistema",
};

export function ThemeToggle(): React.JSX.Element {
  const { theme, setTheme } = useTheme();
  const label = THEME_LABEL[theme];

  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={`Tema atual: ${label}. Clique para alternar.`}
      aria-live="polite"
      onClick={() => setTheme(NEXT_THEME[theme])}
    >
      {label}
    </Button>
  );
}
