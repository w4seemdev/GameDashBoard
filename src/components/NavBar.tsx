import { Box, Flex, HStack, Icon, Text } from "@chakra-ui/react";
import { BsJoystick } from "react-icons/bs";
import { ColorMode } from "./ColorMode";
import SearchInput from "./searchInput";

interface Props {
  onSearch: (searchText: string) => void;
}

export const NavBar = ({ onSearch }: Props) => {
  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex={20}
      bg="rgba(7,8,12,0.72)"
      backdropFilter="blur(14px) saturate(140%)"
      borderBottom="1px solid"
      borderColor="arcade.border"
    >
      <Flex
        align="center"
        gap={{ base: 3, md: 6 }}
        maxW="1600px"
        mx="auto"
        px={{ base: 4, md: 6 }}
        py={3}
      >
        {/* brand mark */}
        <HStack spacing={2.5} flexShrink={0} as="a" href="#" role="group">
          <Flex
            align="center"
            justify="center"
            boxSize="38px"
            borderRadius="11px"
            bgGradient="linear(135deg, brand.400, brand.600)"
            color="#06150a"
            boxShadow="0 0 22px rgba(198,242,78,0.45)"
            transition="transform 0.2s ease"
            _groupHover={{ transform: "rotate(-8deg) scale(1.05)" }}
          >
            <Icon as={BsJoystick} boxSize={5} />
          </Flex>
          <Box display={{ base: "none", sm: "block" }}>
            <Text
              fontFamily="var(--font-display)"
              fontWeight={700}
              fontSize="lg"
              letterSpacing="0.08em"
              lineHeight="1"
            >
              ARCADE
            </Text>
            <Text
              fontSize="9px"
              letterSpacing="0.34em"
              color="arcade.faint"
              textTransform="uppercase"
              mt="2px"
            >
              Game Index
            </Text>
          </Box>
        </HStack>

        {/* search grows to fill */}
        <Box flex="1" maxW="560px" mx="auto">
          <SearchInput onSearch={onSearch} placeholder="Search the arcade…" />
        </Box>

        <Flex flexShrink={0}>
          <ColorMode />
        </Flex>
      </Flex>
    </Box>
  );
};
