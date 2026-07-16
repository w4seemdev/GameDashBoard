import { Box, Flex, Icon, Text, VStack } from "@chakra-ui/react";
import { IconType } from "react-icons";
import {
  BsController,
  BsCompass,
  BsStarFill,
  BsCollectionPlay,
  BsLightningChargeFill,
} from "react-icons/bs";

type NavItem = {
  label: string;
  icon: IconType;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Discover", icon: BsCompass, href: "#discover" },
  { label: "Library", icon: BsController, href: "#library" },
  { label: "Top Rated", icon: BsStarFill, href: "#top-rated" },
  { label: "Collections", icon: BsCollectionPlay, href: "#collections" },
];

interface NavLinkProps extends NavItem {
  active?: boolean;
}

const NavLink = ({ label, icon, href, active }: NavLinkProps) => (
  <Flex
    as="a"
    href={href}
    align="center"
    gap={3}
    w="full"
    px={3}
    py={2.5}
    borderRadius="11px"
    position="relative"
    role="group"
    color={active ? "arcade.text" : "arcade.dim"}
    bg={active ? "arcade.surface2" : "transparent"}
    transition="all 0.16s ease"
    _hover={{ color: "arcade.text", bg: "arcade.surface2" }}
  >
    {active && (
      <Box
        position="absolute"
        left="-9px"
        top="50%"
        transform="translateY(-50%)"
        w="3px"
        h="18px"
        borderRadius="full"
        bg="brand.400"
        boxShadow="0 0 12px rgba(198,242,78,0.7)"
      />
    )}
    <Icon
      as={icon}
      boxSize={4}
      color={active ? "brand.400" : "arcade.faint"}
      _groupHover={{ color: "brand.300" }}
      transition="color 0.16s ease"
    />
    <Text fontSize="sm" fontWeight={active ? 600 : 500}>
      {label}
    </Text>
  </Flex>
);

/**
 * Persistent brand rail. Decorative navigation that anchors the arcade
 * identity on the left edge of the dashboard (desktop only).
 */
const SideBar = () => {
  return (
    <VStack align="stretch" spacing={1} position="sticky" top="92px">
      <Text
        fontFamily="var(--font-display)"
        fontSize="11px"
        fontWeight={600}
        letterSpacing="0.22em"
        textTransform="uppercase"
        color="arcade.faint"
        px={3}
        mb={1}
      >
        Browse
      </Text>
      {navItems.map((item, i) => (
        <NavLink key={item.label} {...item} active={i === 0} />
      ))}

      <Box
        mt={5}
        p={4}
        borderRadius="14px"
        border="1px solid"
        borderColor="arcade.border"
        bgGradient="linear(to-br, rgba(198,242,78,0.10), rgba(139,107,255,0.10))"
        position="relative"
        overflow="hidden"
      >
        <Icon as={BsLightningChargeFill} color="brand.300" boxSize={4} mb={2} />
        <Text fontSize="xs" color="arcade.dim" lineHeight="1.5">
          Powered by the{" "}
          <Text as="span" color="brand.300" fontWeight={600}>
            RAWG
          </Text>{" "}
          video games database.
        </Text>
      </Box>
    </VStack>
  );
};

export default SideBar;
