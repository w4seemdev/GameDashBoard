import { Box, Heading, Text } from "@chakra-ui/react";
import { GameQuery } from "../App";

interface Props {
  gameQuery: GameQuery;
}

const GameHeading = ({ gameQuery }: Props) => {
  const platform = gameQuery.platform?.name;
  const genre = gameQuery.genre?.name;
  const heading = `${platform || ""} ${genre || ""} Games`.replace(/\s+/g, " ").trim();

  return (
    <Box mb={6}>
      <Text
        fontFamily="var(--font-display)"
        fontSize="12px"
        fontWeight={600}
        letterSpacing="0.28em"
        textTransform="uppercase"
        color="brand.400"
        mb={1.5}
      >
        ▸ Browse the index
      </Text>
      <Heading
        as="h1"
        fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
        lineHeight="1.04"
        bgGradient="linear(to-b, #ffffff, #aab2c5)"
        bgClip="text"
      >
        {heading}
      </Heading>
    </Box>
  );
};

export default GameHeading;
