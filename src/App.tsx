import { Box, Flex, Grid, GridItem, Show } from "@chakra-ui/react";
import { useState } from "react";
import { NavBar } from "./components/NavBar";
import MainBody from "./components/MainBody";
import GenreList from "./components/GenreList";
import PlatFormSelecter from "./components/platFormSelecter";
import SortSelector from "./components/sortSelector";
import GameHeading from "./components/GameHeading";
import SideBar from "./components/SideBar";
import { Genre } from "./hooks/useGenres";
import { Platform } from "./hooks/useData";

export interface GameQuery {
  genre: Genre | null;
  platform: Platform | null;
  sortOrder: string;
  searchText: string;
}

function App() {
  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery);

  return (
    <Box minH="100vh">
      <NavBar
        onSearch={(searchText) => setGameQuery({ ...gameQuery, searchText })}
      />

      <Grid
        maxW="1600px"
        mx="auto"
        px={{ base: 4, md: 6 }}
        py={{ base: 6, md: 8 }}
        gap={{ base: 6, lg: 9 }}
        templateAreas={{
          base: `"main"`,
          lg: `"aside main"`,
        }}
        templateColumns={{ base: "1fr", lg: "248px 1fr" }}
        alignItems="start"
      >
        <Show above="lg">
          <GridItem area="aside">
            <Flex
              direction="column"
              gap={7}
              position="sticky"
              top="86px"
              maxH="calc(100vh - 100px)"
              overflowY="auto"
              pr={1}
              sx={{
                "&::-webkit-scrollbar": { width: "6px" },
              }}
            >
              <GenreList
                selectedGenre={gameQuery.genre}
                onSelectGenre={(genre) =>
                  setGameQuery({ ...gameQuery, genre })
                }
              />
              <SideBar />
            </Flex>
          </GridItem>
        </Show>

        <GridItem area="main" minW={0}>
          <GameHeading gameQuery={gameQuery} />

          <Flex gap={3} mb={7} wrap="wrap" align="center">
            <PlatFormSelecter
              slectedPlatform={gameQuery.platform}
              onSelectPlatform={(platform) =>
                setGameQuery({ ...gameQuery, platform })
              }
            />
            <SortSelector
              sortOrder={gameQuery.sortOrder}
              onSelectSortOrder={(sortOrder) =>
                setGameQuery({ ...gameQuery, sortOrder })
              }
            />
          </Flex>

          <MainBody gameQuery={gameQuery} />
        </GridItem>
      </Grid>
    </Box>
  );
}

export default App;
