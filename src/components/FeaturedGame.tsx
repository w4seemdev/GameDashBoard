import { Badge, Box, Button, Flex, Heading, Image, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { Game } from "../hooks/useData";
import getCroppedImageUrl from "../services/imgUrl";
import PlatFormIcon from "./platFormIcon";

const MotionBox = motion(Box);

interface Props {
  game: Game;
}

/**
 * Wide hero card for the highest-scoring title in the current result set.
 *
 * The grid previously gave every game identical visual weight, so nothing led
 * the eye. Promoting one title creates a hierarchy and gives the page an
 * obvious entry point.
 */
const FeaturedGame = ({ game }: Props) => {
  const platforms = game.parent_platforms?.map((p) => p.platform) ?? [];
  const score = game.metacritic;
  const rating = typeof game.rating === "number" ? game.rating : 0;

  return (
    <MotionBox
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      role="group"
      position="relative"
      overflow="hidden"
      borderRadius="20px"
      border="1px solid"
      borderColor="arcade.border"
      bg="arcade.surface"
      mb={8}
      minH={{ base: "300px", md: "340px" }}
      _hover={{ borderColor: "var(--lime)" }}
    >
      {/* backdrop */}
      <Image
        src={getCroppedImageUrl(game.background_image)}
        alt=""
        aria-hidden="true"
        position="absolute"
        inset={0}
        w="100%"
        h="100%"
        objectFit="cover"
        transition="transform 0.7s cubic-bezier(0.22,1,0.36,1)"
        _groupHover={{ transform: "scale(1.05)" }}
      />
      {/* legibility scrim: strong on the left where the copy sits */}
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-r, rgba(7,8,12,0.96) 0%, rgba(7,8,12,0.86) 38%, rgba(7,8,12,0.35) 70%, rgba(7,8,12,0.15) 100%)"
      />
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-t, rgba(7,8,12,0.9) 0%, transparent 55%)"
      />

      <Flex
        position="relative"
        direction="column"
        justify="center"
        h="100%"
        minH={{ base: "300px", md: "340px" }}
        maxW={{ base: "100%", md: "62%" }}
        p={{ base: 6, md: 9 }}
        gap={4}
      >
        <Flex align="center" gap={2.5} wrap="wrap">
          <Badge
            bg="var(--lime)"
            color="#06150a"
            fontFamily="var(--font-display)"
            fontSize="10px"
            letterSpacing="0.16em"
            textTransform="uppercase"
            px={2.5}
            py={1}
            borderRadius="6px"
          >
            Featured
          </Badge>
          {typeof score === "number" && (
            <Badge
              bg="transparent"
              border="1px solid"
              borderColor={score >= 90 ? "var(--lime)" : "arcade.borderStrong"}
              color={score >= 90 ? "var(--lime)" : "arcade.dim"}
              fontFamily="var(--font-display)"
              fontSize="10px"
              letterSpacing="0.14em"
              px={2.5}
              py={1}
              borderRadius="6px"
            >
              METACRITIC {score}
            </Badge>
          )}
        </Flex>

        <Heading
          as="h2"
          fontSize={{ base: "3xl", md: "5xl" }}
          lineHeight="1.02"
          letterSpacing="-0.02em"
          noOfLines={2}
        >
          {game.name}
        </Heading>

        <Flex align="center" gap={4} wrap="wrap">
          <PlatFormIcon platforms={platforms} />
          <Flex align="center" gap={1.5}>
            <Text fontSize="sm" color="var(--lime)" fontWeight={700}>
              {rating.toFixed(1)}
            </Text>
            <Text fontSize="sm" color="arcade.faint">
              / 5 player rating
            </Text>
          </Flex>
        </Flex>

        <Flex gap={3} pt={1} wrap="wrap">
          <Button size="sm" colorScheme="brand" px={5}>
            View details
          </Button>
          <Button size="sm" variant="arcade" px={5}>
            Add to library
          </Button>
        </Flex>
      </Flex>
    </MotionBox>
  );
};

export default FeaturedGame;
