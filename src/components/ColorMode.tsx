import { IconButton, useColorMode } from "@chakra-ui/react";
import { BsSunFill, BsMoonStarsFill } from "react-icons/bs";

export const ColorMode = () => {
  const { toggleColorMode, colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <IconButton
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      onClick={toggleColorMode}
      icon={isDark ? <BsSunFill /> : <BsMoonStarsFill />}
      variant="arcade"
      size="md"
      borderRadius="11px"
      color={isDark ? "brand.300" : "arcade.dim"}
      fontSize="16px"
    />
  );
};
