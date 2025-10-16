import React, { useState } from "react";

import { useThemeStore } from "@/store/themeStore";
import { motion } from "motion/react";

const SideBar = () => {
  const { fullSidebar } = useThemeStore();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="border-cs-border-color sticky top-0 left-0 h-screen overflow-auto border-r-[1px] bg-cs-sidebar-bg p-4 shadow-lg"
      initial={{ width: "5%" }}
      animate={{ width: fullSidebar ? "16.666%" : "5%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      // whileHover={{ width: "16.666%" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      SideBar
    </motion.div>
  );
};

export default SideBar;
