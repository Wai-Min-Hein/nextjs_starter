import React from "react";

import { useThemeStore } from "@/store/themeStore";
import { PiArrowArcLeft } from "react-icons/pi";

import { Button } from "./ui/button";
import ToggleButton from "./ui/toggleButton";

const TopBar = () => {
  const { toggleSidebar } = useThemeStore();
  return (
    <nav className="bg-cs-secondary-bg border-cs-border-color jstart flex items-center  gap-2 border-b-[1px] px-6 py-4">
      <div className="flex-1">
        <Button
          onClick={toggleSidebar}
          className="border-cs-border-color grid h-9 w-9 cursor-pointer place-items-center rounded-full border-[1px] shadow-sm"
          variant={"noBg"}
        >
          <PiArrowArcLeft />
        </Button>
      </div>
      <ToggleButton />
    </nav>
  );
};

export default TopBar;
