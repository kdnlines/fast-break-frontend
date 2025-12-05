import {
  getGameById,
  getGames,
  getGameToday,
  getRoster,
  getResults,
  predictGame,
  predictTeams,
  getTeams,
  getPastGames,
} from "@/libs/game";
import { Prediction } from "@/libs/types";
import {
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const useQueryGames = () => {
  const days = 7;
  return useQuery({
    queryKey: ["games"],

    queryFn: () => getGames(days),
    staleTime: 1000 * 60 * 60 * 24,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchInterval: 1000 * 60 * 5, // 5 minutes
    refetchIntervalInBackground: false,
  });
};

export const useQueryGameToday = () => {
  return useQuery({
    queryKey: ["gameToday"],
    queryFn: () => getGameToday(),
    staleTime: 1000 * 60 * 60 * 24,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchInterval: 1000 * 60 * 5, // 5 minutes
    refetchIntervalInBackground: false,
  });
};

export const useQueryGameById = (gameId: number) => {
  return useQuery({
    queryKey: ["gameById", gameId],
    queryFn: () => getGameById(gameId.toString()),
    staleTime: 1000 * 60 * 60 * 24,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchInterval: 1000 * 60 * 5, // 5 minutes
    refetchIntervalInBackground: false,
  });
};

export const useQueryPredictGame = (gameId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (gameId: number) => predictGame(gameId.toString()),
    onSuccess: (data: Prediction) => {
      queryClient.invalidateQueries({ queryKey: ["gameById", gameId] });
      return data;
    },
    onError: (error) => {
      console.error(error);
    },
  });
};

export const useQueryPredictTeams = (homeTeam: number, awayTeam: number) => {
  return useQuery({
    queryKey: ["predictTeams", homeTeam, awayTeam],
    queryFn: () => predictTeams(homeTeam, awayTeam),
    staleTime: 1000 * 60 * 60 * 24,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchInterval: 1000 * 60 * 5, // 5 minutes
    refetchIntervalInBackground: false,
  });
};

export const useQueryResults = () => {
  return useQuery({
    queryKey: ["results"],
    queryFn: getResults,
    staleTime: 1000 * 60 * 60 * 24,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchInterval: 1000 * 60 * 5, // 5 minutes
    refetchIntervalInBackground: false,
  });
};

export const useQueryRoster = (teamId: number) => {
  return useQuery({
    queryKey: ["roster", teamId],
    queryFn: () => getRoster(teamId),
    staleTime: 1000 * 60 * 60 * 24,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchInterval: 1000 * 60 * 5, // 5 minutes
    refetchIntervalInBackground: false,
  });
};

export const useQueryTeams = () => {
  return useQuery({
    queryKey: ["teams"],
    queryFn: getTeams,
    staleTime: 1000 * 60 * 60 * 24,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchInterval: 1000 * 60 * 5, // 5 minutes
    refetchIntervalInBackground: false,
  });
};

export const useQueryPastGames = () => {
  return useQuery({
    queryKey: ["pastGames"],
    queryFn: getPastGames,
    staleTime: 1000 * 60 * 60 * 24,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchInterval: 1000 * 60 * 5, // 5 minutes
    refetchIntervalInBackground: false,
  });
};
