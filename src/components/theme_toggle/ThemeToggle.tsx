import { LuMoon, LuSun } from "react-icons/lu";
import useTheme from "./useTheme";

// Floating light/dark switch, styled in base.css.
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
    >
      <LuSun aria-hidden="true" />
      <LuMoon aria-hidden="true" />
    </button>
  );
}

export default ThemeToggle;
