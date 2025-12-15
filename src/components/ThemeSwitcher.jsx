


import { useTheme } from "../contexts/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";

const ThemeSwitcher = () => {
  const { currentTheme, toggleTheme } = useTheme();

  return (
    <button
      className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-accent border-none text-white text-2xl cursor-pointer flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl z-[1001]"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={currentTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      <AnimatePresence mode="wait">
        {currentTheme === "dark" ? (
          <motion.i
            key="sun"
            className="fas fa-sun"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.3 }}
          />
        ) : (
          <motion.i
            key="moon"
            className="fas fa-moon"
            initial={{ opacity: 0, rotate: 90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: -90 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
    </button>
  );
};

export default ThemeSwitcher;
