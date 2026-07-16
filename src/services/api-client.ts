import axios from "axios";

// Read the RAWG API key from the environment. Set VITE_RAWG_KEY in a local
// .env file (see .env.example). No key is bundled in source.
const RAWG_KEY = import.meta.env.VITE_RAWG_KEY;

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: RAWG_KEY,
  },
});
