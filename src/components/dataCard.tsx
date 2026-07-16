import {
  Box,
  Flex,
  Heading,
  HStack,
  Image,
  Text,
} from "@chakra-ui/react";
import { Game } from "../hooks/useData";
import PlatFormIcon from "./platFormIcon";
import CriticScore from "./criticScore";
import getCroppedImageUrl from "../services/imgUrl";

interface Props {
  game: Game;
}

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='100%' height='100%' fill='#11141d'/><text x='50%' y='50%' fill='#313a52' font-family='sans-serif' font-size='22' text-anchor='middle' dominant-baseline='middle'>NO IMAGE</text></svg>`
  );

const DataCard = ({ game }: Props) => {
  const platforms = game.parent_platforms?.map((p) => p.platform) ?? [];
  const rating = typeof game.rating === "number" ? game.rating : 0;

  return (
    <Box
      role="group"
      h="100%"
      display="flex"
      flexDir="column"
      bg="arcade.surface"
      border="1px solid"
      borderColor="arcade.border"
      borderRadius="var(--radius-lg)"
      overflow="hidden"
      position="relative"
      boxShadow="var(--shadow-card)"
      transition="border-color 0.2s ease, box-shadow 0.2s ease"
      _groupHover={{
        borderColor: "var(--lime)",
        boxShadow:
          "0 0 0 1px rgba(198,242,78,0.35), 0 26px 50px -20px rgba(0,0,0,0.9)",
      }}
    >
      {/* media */}
      <Box position="relative" overflow="hidden" aspectRatio={16 / 10}>
        <Image
          src={getCroppedImageUrl(game.background_image) || FALLBACK_IMG}
          alt={game.name}
          fallbackSrc={FALLBACK_IMG}
          loading="lazy"
          objectFit="cover"
          w="100%"
          h="100%"
          transition="transform 0.5s cubic-bezier(0.22,1,0.36,1)"
          _groupHover={{ transform: "scale(1.07)" }}
        />
        {/* gradient scrim */}
        <Box
          position="absolute"
          inset={0}
          bgGradient="linear(to-t, rgba(7,8,12,0.92) 4%, rgba(7,8,12,0.15) 42%, transparent 70%)"
          pointerEvents="none"
        />
        {/* floating score */}
        <Box position="absolute" top={3} right={3}>
          <CriticScore score={game.metacritic} />
        </Box>
        {/* platforms over the scrim bottom */}
        <Box position="absolute" left={3} bottom={2.5}>
          <PlatFormIcon platforms={platforms} />
        </Box>
      </Box>

      {/* body */}
      <Flex direction="column" flex="1" p={4} pt={3} gap={2}>
        <Heading
          as="h3"
          fontSize="lg"
          lineHeight="1.2"
          noOfLines={2}
          transition="color 0.18s ease"
          _groupHover={{ color: "brand.300" }}
        >
          {game.name}
        </Heading>

        <Flex mt="auto" align="center" justify="space-between" pt={1}>
          <RatingDots rating={rating} />
          <Text
            fontFamily="var(--font-display)"
            fontSize="11px"
            letterSpacing="0.16em"
            textTransform="uppercase"
            color="arcade.faint"
          >
            View
            <Box
              as="span"
              ml={1.5}
              transition="all 0.2s ease"
              display="inline-block"
              _groupHover={{ color: "brand.300", transform: "translateX(3px)" }}
            >
              →
            </Box>
          </Text>
        </Flex>
      </Flex>
    </Box>
  );
};

/* Five-dot rating drawn from RAWG's 0–5 average rating. */
const RatingDots = ({ rating }: { rating: number }) => {
  const filled = Math.round(rating);
  return (
    <HStack spacing="3px" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Box
          key={i}
          w="6px"
          h="6px"
          borderRadius="full"
          bg={i < filled ? "brand.400" : "arcade.border"}
          boxShadow={i < filled ? "0 0 8px rgba(198,242,78,0.55)" : "none"}
        />
      ))}
    </HStack>
  );
};

export default DataCard;
