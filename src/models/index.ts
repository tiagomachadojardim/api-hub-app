// Weather Types
export interface WeatherData {
  temperature: number;
  windSpeed: number;
  humidity: number;
  weatherCode: number;
  city: string;
  time: string;
}

// Crypto Types
export interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
}

// Pokemon Types
export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    back_default?: string;
    front_shiny?: string;
    back_shiny?: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  abilities?: Array<{
    ability: {
      name: string;
    };
  }>;
  height: number;
  weight: number;
  base_experience?: number;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
}

export interface PokemonListItem {
  name: string;
  url: string;
}

// Movie/Show Types (TVMaze API)
export interface Show {
  id: number;
  name: string;
  summary: string;
  image: {
    medium: string;
    original: string;
  } | null;
  premiered: string;
  rating: {
    average: number | null;
  };
  genres: string[];
  status: string;
  network: {
    name: string;
    country: { name: string };
  } | null;
  webChannel: {
    name: string;
  } | null;
  language: string;
}

export interface ShowDetails extends Show {
  cast: Array<{
    person: {
      id: number;
      name: string;
      image: { medium: string } | null;
    };
    character: {
      id: number;
      name: string;
      image: { medium: string } | null;
    };
  }>;
  episodes: Array<{
    id: number;
    name: string;
    season: number;
    number: number;
    airdate: string;
    runtime: number;
    summary: string;
    image: { medium: string } | null;
  }>;
}

// News Types
export interface NewsArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  content: string;
}

// Currency Types
export interface CurrencyRates {
  [key: string]: number;
}

export interface CurrencyData {
  base: string;
  rates: CurrencyRates;
  date: string;
}

// Book Types
export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  isbn?: string[];
}

// Fun Types
export interface Joke {
  type: string;
  setup?: string;
  delivery?: string;
  joke?: string;
  category?: string;
  flags?: {
    nsfw: boolean;
    religious: boolean;
    political: boolean;
    racist: boolean;
    sexist: boolean;
    explicit: boolean;
  };
}
