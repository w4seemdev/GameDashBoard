import { GameQuery } from "../App";
import useingData from "./usingData";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  name: string;
  background_image: string;
  parent_platforms: { platform: Platform }[];
  metacritic: number | null;
  rating?: number;
}

const useData = (gameQuery: GameQuery) =>
  useingData<Game>(
    "/games",
    [gameQuery], // deps array (re-fetch whenever the query changes)
    {
      params: {
        genres: gameQuery.genre?.id,
        platforms: gameQuery.platform?.id,
        ordering: gameQuery.sortOrder,
        search: gameQuery.searchText,
      },
    }
  );

export default useData;
