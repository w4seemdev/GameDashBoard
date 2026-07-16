import { Box, Flex, Skeleton } from "@chakra-ui/react";

/* Loading placeholder that mirrors DataCard's geometry so the grid doesn't
   shift when real data arrives. */
const GameCardSkltn = () => {
  return (
    <Box
      h="100%"
      bg="arcade.surface"
      border="1px solid"
      borderColor="arcade.border"
      borderRadius="var(--radius-lg)"
      overflow="hidden"
    >
      <Skeleton
        aspectRatio={16 / 10}
        startColor="var(--surface-2)"
        endColor="var(--surface-3)"
      />
      <Flex direction="column" p={4} gap={3}>
        <Skeleton
          height="18px"
          width="85%"
          startColor="var(--surface-2)"
          endColor="var(--surface-3)"
        />
        <Skeleton
          height="18px"
          width="55%"
          startColor="var(--surface-2)"
          endColor="var(--surface-3)"
        />
        <Flex justify="space-between" pt={1}>
          <Skeleton
            height="8px"
            width="70px"
            startColor="var(--surface-2)"
            endColor="var(--surface-3)"
          />
          <Skeleton
            height="8px"
            width="40px"
            startColor="var(--surface-2)"
            endColor="var(--surface-3)"
          />
        </Flex>
      </Flex>
    </Box>
  );
};

export default GameCardSkltn;
