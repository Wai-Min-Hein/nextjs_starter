"use client";

import { useTheme } from "next-themes";

import { Moon, SunDim } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";

export default function ToggleButton() {
  const { setTheme, theme } = useTheme();
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const isLightMode = theme == "light";

  return (
    <button
      className={`toggle-container border-cs-border-color flex h-[34px] w-[65px] cursor-pointer items-center  shadow-sm rounded-full border-[1px] p-2.5 ${isLightMode ? "justify-start" : "justify-end"}`}
      onClick={toggleTheme}
    >
      <motion.div
        className="toggle-handle bg-cs-warning flex h-[25px] w-[25px] items-center justify-center rounded-full"
        layout
        transition={{
          type: "spring",
          visualDuration: 0.2,
          bounce: 0.2,
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isLightMode ? (
            <motion.div
              key="sun"
              initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
              transition={{ duration: 0.25 }}
            >
              <SunDim size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
              transition={{ duration: 0.25 }}
            >
              <Moon size={20} color="#f9f9fb"/>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </button>
  );
}
