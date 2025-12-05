// ==================== GAME TYPES ====================

export interface GamesToday {
  source: "balldontlie_api" | "cache" | "static";
  count: number;
  games: Game[];
}


export interface Game {
  id: number;
  home_team: string;
  home_team_name: string;
  home_team_logo: string;
  home_team_logo_small?: string;
  away_team: string;
  away_team_name: string;
  away_team_logo: string;
  away_team_logo_small?: string;
  game_date: string;
  status: string;
  home_score: number;
  away_score: number;
  season: number;
}

export interface GameInfo {
  id: number;
  // Home team
  home_team: string;
  home_team_name: string;
  home_team_id: number;
  home_team_city: string;
  home_team_conference: string;
  home_team_division: string;
  home_team_logo: string;
  home_team_logo_small: string;
  // Away team
  away_team: string;
  away_team_name: string;
  away_team_id: number;
  away_team_city: string;
  away_team_conference: string;
  away_team_division: string;
  away_team_logo: string;
  away_team_logo_small: string;
  // Game details
  game_date: string;
  game_time: string | null;
  status: string;
  period: number;
  time_remaining: string | null;
  postseason: boolean;
  season: number;
  home_score: number;
  away_score: number;
  // Tickets
  tickets?: TicketInfo;
}

// ==================== TEAM TYPES ====================

export interface Team {
  id: number;
  abbreviation: string;
  city: string;
  name: string;
  full_name: string;
  conference: string;
  division: string;
  logo_url: string;
  logo_url_small: string;
}

export interface TeamDetails {
  abbreviation: string;
  name: string;
  logo_url: string;
  logo_url_small: string;
  roster: Player[];
  upcoming_games: Game[];
}

// ==================== PLAYER TYPES ====================

export interface Player {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  position: string;
  jersey_number?: string;
  height?: string;
  weight?: string;
  college?: string;
  country?: string;
  draft_year?: number;
  draft_round?: number;
  draft_number?: number;
  team?: string;
  team_name?: string;
  headshot_url: string;
}

export interface PlayerStats {
  player_id: number;
  name: string;
  position: string;
  minutes: string;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fg_made: number;
  fg_attempted: number;
  fg3_made: number;
  fg3_attempted: number;
  ft_made: number;
  ft_attempted: number;
  headshot_url: string;
}

export interface PlayerSeasonAverages {
  player_id: number;
  season: number;
  games_played: number;
  minutes: number;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fg_pct: number;
  fg3_pct: number;
  ft_pct: number;
  headshot_url?: string;
}

// ==================== PREDICTION TYPES ====================

export interface KeyPlayer {
  id: number;
  name: string;
  position: string;
  headshot_url: string;
  impact_reason: string;
}

export interface Prediction {
  game_id: number;
  home_team: string;
  home_team_name?: string;
  home_team_logo?: string;
  away_team: string;
  away_team_name?: string;
  away_team_logo?: string;
  home_win_probability: number;
  away_win_probability: number;
  predicted_winner: string;
  predicted_winner_logo?: string;
  confidence: "High" | "Medium" | "Low";
  key_players?: KeyPlayer[];
  prediction_factors?: string[];
  predicted_winner_name?: string;
}

export interface PredictionRecord {
  game: string;
  predicted: number;
  actual: number;
  correct: boolean;
}

export interface PredictionResults {
  accuracy: number;
  total_predictions: number;
  records: PredictionRecord[];
}

// ==================== BOX SCORE TYPES ====================

export interface BoxScore {
  game_id: number;
  home_team: string;
  away_team: string;
  home_players: PlayerStats[];
  away_players: PlayerStats[];
}

// ==================== TICKET TYPES ====================

export interface TicketPrices {
  lowest_price: number | null;
  average_price: number | null;
  highest_price: number | null;
  listing_count: number | null;
}

export interface Venue {
  name: string | null;
  city: string | null;
  state: string | null;
  capacity: number | null;
  address: string | null;
}

export interface TicketInfo {
  available: boolean;
  event_id?: number;
  event_url?: string;
  venue?: Venue;
  prices?: TicketPrices;
  popularity?: number;
  buy_url?: string;
  note?: string;
  error?: string;
  ticketmaster_search_url?: string;
  seatgeek_search_url?: string;
}

// ==================== GAME DETAILS (FULL) ====================

export interface GameDetailsFull {
  game: GameInfo;
  home_team_details: TeamDetails;
  away_team_details: TeamDetails;
}

// ==================== API RESPONSE TYPES ====================

export interface GamesResponse {
  source: "balldontlie_api" | "cache" | "static";
  count: number;
  games: Game[];
}

export interface TeamsResponse {
  source: "balldontlie_api" | "model";
  count: number;
  teams: Team[] | string[];
}

export interface PlayersResponse {
  count: number;
  players: Player[];
}

export interface TicketsResponse {
  game_id: number;
  matchup: string;
  game_date: string;
  tickets: TicketInfo;
}

// ==================== ROSTER RESPONSE ====================

export interface RosterResponse {
  team_id: number;
  count: number;
  players: Player[];
}

// ==================== UI SECTION TYPES ====================

export interface Section {
  id: string;
  title: string;
  data: Game[];
}

// ==================== DEPRECATED (use GameInfo instead) ====================
/** @deprecated Use GameInfo instead */
export type gameInfo = GameInfo;