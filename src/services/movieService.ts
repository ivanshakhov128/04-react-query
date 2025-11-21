import axios from "axios";
import type { AxiosResponse } from "axios";
import type { Movie } from "../types/movie";

const BASE_URL = "https://api.themoviedb.org/3/search/movie";

const TOKEN = import.meta.env.VITE_TMDB_TOKEN as string;

export interface MovieResponse {
  results: Movie[];
  total_pages: number;
  page: number;
}

export const fetchMovies = async (
  query: string,
  page: number
): Promise<MovieResponse> => {
  const config = {
    params: { query, page },
    headers: { Authorization: `Bearer ${TOKEN}` },
  };

  const response: AxiosResponse<MovieResponse> = await axios.get<MovieResponse>(
    BASE_URL,
    config
  );

  return response.data;
};
