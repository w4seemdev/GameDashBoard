import {
  Box,
  Button,
  HStack,
  Image,
  List,
  ListItem,
  Skeleton,
  Text,
  VStack,
} from "@chakra-ui/react";
import useGenres, { Genre } from "../hooks/useGenres";

interface Props {
  onSelectGenre: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <Text
    fontFamily="var(--font-display)"
    fontSize="11px"
    fontWeight={600}
    letterSpacing="0.22em"
    textTransform="uppercase"
    color="arcade.faint"
    px={2}
    mb={2}
  >
    {children}
  </Text>
);

const GenreList = ({ selectedGenre, onSelectGenre }: Props) => {
  const { dataa, isLoading, error } = useGenres();

  if (error) return null;

  if (isLoading) {
    return (
      <Box>
        <SectionLabel>Genres</SectionLabel>
        <VStack align="stretch" spacing={2}>
          {Array.from({ length: 10 }).map((_, i) => (
            <HStack key={i} px={2} py={1}>
              <Skeleton
                boxSize="30px"
                borderRadius="9px"
                startColor="var(--surface-2)"
                endColor="var(--surface-3)"
              />
              <Skeleton
                height="12px"
                width={`${55 + ((i * 7) % 35)}%`}
                startColor="var(--surface-2)"
                endColor="var(--surface-3)"
              />
            </HStack>
          ))}
        </VStack>
      </Box>
    );
  }

  return (
    <Box as="nav" aria-label="Genres">
      <SectionLabel>Genres</SectionLabel>
      <List spacing={1}>
        {dataa.map((genre) => {
          const active = genre.id === selectedGenre?.id;
          return (
            <ListItem key={genre.id}>
              <Button
                onClick={() => onSelectGenre(genre)}
                w="full"
                h="auto"
                px={2}
                py={1.5}
                justifyContent="flex-start"
                variant="ghost"
                borderRadius="11px"
                role="group"
                aria-pressed={active}
                bg={active ? "arcade.surface2" : "transparent"}
                _hover={{ bg: "arcade.surface2" }}
                _active={{ bg: "arcade.surface2" }}
              >
                <HStack spacing={3} w="full">
                  <Image
                    objectFit="cover"
                    boxSize="30px"
                    borderRadius="9px"
                    src={genre.image_background}
                    alt=""
                    border="1px solid"
                    borderColor={active ? "brand.400" : "arcade.border"}
                    boxShadow={active ? "0 0 12px rgba(198,242,78,0.4)" : "none"}
                    transition="all 0.18s ease"
                  />
                  <Text
                    fontSize="sm"
                    fontWeight={active ? 600 : 500}
                    color={active ? "arcade.text" : "arcade.dim"}
                    whiteSpace="normal"
                    textAlign="left"
                    _groupHover={{ color: "arcade.text" }}
                  >
                    {genre.name}
                  </Text>
                </HStack>
              </Button>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
};

export default GenreList;
