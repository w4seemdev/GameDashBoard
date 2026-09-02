import { Box, Flex, SimpleGrid, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { Game } from "../hooks/useData";

const MotionBox = motion(Box);

interface Props {
  games: Game[];
  isLoading: boolean;
}

interface Stat {
  label: string;
  value: string;
  sub: string;
  accent: string;
}

/**
 * Summary strip that gives the page a dashboard identity instead of being a
 * plain grid. Every figure is derived from the rows currently on screen, so it
 * reacts to genre/platform/search filters rather than showing static totals.
 */
const DashboardStats = ({ games, isLoading }: Props) => {
  const stats: Stat[] = useMemo(() => {
    if (!games.length) return [];

    const rated = games.filter((g) => typeof g.metacritic === "number");
    const avg =
      rated.reduce((sum, g) => sum + (g.metacritic ?? 0), 0) /
      (rated.length || 1);

    const acclaimed = games.filter((g) => (g.metacritic ?? 0) >= 90).length;

    const counts = new Map<string, number>();
    games.forEach((g) =>
      g.parent_platforms?.forEach(({ platform }) =>
        counts.set(platform.name, (counts.get(platform.name) ?? 0) + 1)
      )
    );
    const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];

    return [
      {
        label: "In view",
        value: String(games.length),
        sub: games.length === 1 ? "title" : "titles",
        accent: "var(--lime)",
      },
      {
        label: "Avg score",
        value: rated.length ? avg.toFixed(1) : "—",
        sub: rated.length ? `across ${rated.length} rated` : "no scores",
        accent: "#38c6e8",
      },
      {
        label: "Acclaimed",
        value: String(acclaimed),
        sub: "scoring 90+",
        accent: "#c6f24e",
      },
      {
        label: "Top platform",
        value: top ? top[0] : "—",
        sub: top ? `${top[1]} titles` : "none",
        accent: "#b45cff",
      },
    ];
  }, [games]);

  if (isLoading || !stats.length) return null;

  return (
    <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 3, md: 4 }} mb={7}>
      {stats.map((s, i) => (
        <MotionBox
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          position="relative"
          overflow="hidden"
          bg="arcade.surface"
          border="1px solid"
          borderColor="arcade.border"
          borderRadius="14px"
          px={4}
          py={3.5}
          _hover={{ borderColor: "arcade.borderStrong" }}
        >
          {/* accent rail */}
          <Box
            position="absolute"
            left={0}
            top={0}
            bottom={0}
            w="2px"
            bg={s.accent}
            opacity={0.9}
          />
          <Text
            fontFamily="var(--font-display)"
            fontSize="10px"
            letterSpacing="0.18em"
            textTransform="uppercase"
            color="arcade.faint"
            mb={1.5}
          >
            {s.label}
          </Text>
          <Flex align="baseline" gap={2} wrap="wrap">
            <Text
              fontFamily="var(--font-display)"
              fontSize={{ base: "xl", md: "2xl" }}
              lineHeight="1"
              color="arcade.text"
              noOfLines={1}
            >
              {s.value}
            </Text>
            <Text fontSize="11px" color="arcade.faint" noOfLines={1}>
              {s.sub}
            </Text>
          </Flex>
        </MotionBox>
      ))}
    </SimpleGrid>
  );
};

export default DashboardStats;
