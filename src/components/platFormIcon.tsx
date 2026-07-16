import {
  FaWindows,
  FaApple,
  FaPlaystation,
  FaXbox,
  FaLinux,
  FaAndroid,
} from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { SiNintendoswitch } from "react-icons/si";
import { BsGlobe } from "react-icons/bs";
import { Platform } from "../hooks/useData";
import { HStack, Icon } from "@chakra-ui/react";
import { IconType } from "react-icons";

interface Props {
  platforms: Platform[];
}

const iconMap: { [key: string]: IconType } = {
  pc: FaWindows,
  mac: FaApple,
  ios: MdPhoneIphone,
  android: FaAndroid,
  web: BsGlobe,
  playstation: FaPlaystation,
  xbox: FaXbox,
  linux: FaLinux,
  nintendo: SiNintendoswitch,
};

const PlatFormIcon = ({ platforms }: Props) => {
  // Dedupe by slug so a game on several Xbox generations shows one Xbox icon.
  const seen = new Set<string>();
  const unique = platforms.filter((p) => {
    if (!iconMap[p.slug] || seen.has(p.slug)) return false;
    seen.add(p.slug);
    return true;
  });

  if (unique.length === 0) return null;

  return (
    <HStack
      spacing={2}
      px={2}
      py={1}
      borderRadius="full"
      bg="rgba(7,8,12,0.55)"
      backdropFilter="blur(6px)"
      border="1px solid var(--border)"
    >
      {unique.map((platform) => (
        <Icon
          key={platform.id}
          as={iconMap[platform.slug]}
          boxSize="13px"
          color="arcade.dim"
          aria-label={platform.name}
        />
      ))}
    </HStack>
  );
};

export default PlatFormIcon;
