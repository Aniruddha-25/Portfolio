import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function useTheme() {
  // theme-init.js has already picked the theme from the local time before React loads.
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // A manual choice lasts until the page is reloaded. Nothing is stored, so the time decides again.
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return { theme, toggleTheme };
}
