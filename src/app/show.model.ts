export interface Show {
  id: number;
  name: string;
  type?: string;
  language?: string;
  genres?: string[];
  status?: string;
  runtime?: number;
  averageRuntime?: number;
  premiered?: string;
  ended?: string;
  officialSite?: string;
  schedule?: {
    time: string;
    days: string[];
  };
  rating?: {
    average: number;
  };
  weight?: number;
  network?: {
    id: number;
    name: string;
    country: {
      name: string;
      code: string;
      timezone: string;
    };
    officialSite: string;
  };
  webChannel?: any;
  dvdCountry?: any;
  externals?: {
    tvrage: number;
    thetvdb: number;
    imdb: string;
  };
  image?: {
    medium: string;
    original: string;
  };
  summary?: string;
  updated?: number;
  _links?: {
    self: {
      href: string;
    };
  };
}

export interface ShowSearchResult {
  score: number;
  show: Show;
}

export interface CastMember {
  person: {
    id: number;
    name: string;
    country?: {
      name: string;
      code: string;
      timezone: string;
    };
    birthday?: string;
    deathday?: string;
    gender?: string;
    image?: {
      medium: string;
      original: string;
    };
    updated?: number;
    _links?: {
      self: {
        href: string;
      };
    };
  };
  character: {
    id: number;
    name: string;
    image?: {
      medium: string;
      original: string;
    };
    _links?: {
      self: {
        href: string;
      };
    };
  };
  self?: boolean;
  voice?: boolean;
}

export interface ShowWithActors {
  id: number;
  name: string;
  image?: {
    medium: string;
    original: string;
  };
  summary?: string;
  genres?: string[];
  rating?: {
    average: number;
  };
  actors: string[];
}

