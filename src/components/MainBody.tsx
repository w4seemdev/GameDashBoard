import { Box, Flex, Icon, SimpleGrid, Text } from "@chakra-ui/react";
import { BsController, BsEmojiFrown } from "react-icons/bs";
import useData from "../hooks/useData";
import DataCard from "./dataCard";
import GameCardSkltn from "./gameCardSkltn";
import GameCardCont from "./gameCardCont";
import { GameQuery } from "../App";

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
      {dataa.map((game) => (
        <GameCardCont key={game.id}>
          <DataCard game={game} />
        </GameCardCont>
      ))}
    </SimpleGrid>
  );
};

export default MainGrid;
