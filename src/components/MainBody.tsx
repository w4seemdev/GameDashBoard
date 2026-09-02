import { Box, Flex, Icon, SimpleGrid, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { BsController, BsEmojiFrown } from "react-icons/bs";
import useData, { Game } from "../hooks/useData";
import DataCard from "./dataCard";
import GameCardSkltn from "./gameCardSkltn";
import GameCardCont from "./gameCardCont";
import DashboardStats from "./DashboardStats";
import FeaturedGame from "./FeaturedGame";
import { GameQuery } from "../App";

const MotionDiv = motion.div;

interface Props {
  gameQuery: GameQuery;
}

const skeletons = Array.from({ length: 8 });

const StateMessage = ({
  icon,
  title,
  body,
}: {
  icon: typeof BsController;
  title: string;
  body: string;
}) => (
  <Flex
    direction="column"
    align="center"
    justify="center"
    textAlign="center"
    py={20}
    px={6}
    gap={3}
  >
    <Flex
      align="center"
      justify="center"
      boxSize="64px"
      borderRadius="18px"
      bg="arcade.surface"
      border="1px solid"
      borderColor="arcade.border"
    >
      <Icon as={icon} boxSize={7} color="arcade.faint" />
    </Flex>
    <Text fontFamily="var(--font-display)" fontSize="xl" color="arcade.text">
      {title}
    </Text>
    <Text color="arcade.dim" maxW="380px">
      {body}
    </Text>
  </Flex>
);

const MainGrid = ({ gameQuery }: Props) => {
  const { dataa, error, isLoading } = useData(gameQuery);

  /* The hero promotes the strongest title in the current result set; the grid
     then shows the remainder so nothing is duplicated. Only feature a game when
     the set is big enough that losing one from the grid still leaves a grid. */
  const { featured, rest } = useMemo(() => {
    const games = dataa as Game[];
    if (games.length < 4) return { featured: null, rest: games };
    const best = games.reduce((a, b) =>
      (b.metacritic ?? 0) > (a.metacritic ?? 0) ? b : a
    );
    return { featured: best, rest: games.filter((g) => g.id !== best.id) };
  }, [dataa]);

  if (error)
    return (
      <StateMessage
        icon={BsEmojiFrown}
        title="Something glitched"
        body={`We couldn't reach the arcade. ${error}`}
      />
    );

  if (!isLoading && dataa.length === 0)
    return (
      <StateMessage
        icon={BsController}
        title="No games found"
        body="Try a different genre, platform, or search term to fill the grid."
      />
    );

  return (
    <Box>
      <DashboardStats games={dataa as Game[]} isLoading={isLoading} />

      {!isLoading && featured && <FeaturedGame game={featured} />}

      <SimpleGrid
        columns={{ base: 1, sm: 2, lg: 3, xl: 4 }}
        spacing={{ base: 4, md: 5 }}
      >
        {isLoading &&
          skeletons.map((_, i) => (
            <GameCardCont key={`s-${i}`}>
              <GameCardSkltn />
            </GameCardCont>
          ))}
        {rest.map((game, i) => (
          <MotionDiv
            key={game.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            /* Stagger only the first screenful — beyond that the delay would
               make later cards feel unresponsive rather than choreographed. */
            transition={{
              duration: 0.4,
              delay: Math.min(i, 11) * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ height: "100%" }}
          >
            <GameCardCont>
              <DataCard game={game} />
            </GameCardCont>
          </MotionDiv>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default MainGrid;
