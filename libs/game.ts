import { apiClient } from "@/libs/client";
import { Game, GameInfo, GamesResponse, GamesToday, Prediction, PredictionResults, RosterResponse, Team } from "@/libs/types";

export const getGames = async (days: number = 7) => {
  const response: GamesResponse = await apiClient.get(`/games?days=${days}`);
  return response.games;
};


export const getGameToday = async () => {
  const response: GamesToday = await apiClient.get(`/games/today`);
  return response;
};


export const getGameById = async (gameId: string) => {
  const response: GameInfo = await apiClient.get(`/games/${gameId}`);
  return response;
};


export const predictGame = async (gameId: string) => {
  const response: Prediction = await apiClient.post(`/predict/${gameId}`);
  return response;
};

export const predictTeams = async (homeTeam: number, awayTeam: number) => {
  const response: Prediction = await apiClient.get(`/predict/teams/${homeTeam}/${awayTeam}`);
  return response;
};


export const getResults = async () => {
  const response: PredictionResults[] = await apiClient.get(`/results`);
  return response;
};
    
export const getRoster = async (teamId: number) => {
  const response: RosterResponse = await apiClient.get(`/teams/${teamId}/roster`);
  return response;
};

export const getTeams = async () => {
  const response: Team[] = await apiClient.get(`/teams`);
  return response;
};

export const getPastGames = async () => {
  const response: Game[] = await apiClient.get(`/games/past`);
  return response;
};
