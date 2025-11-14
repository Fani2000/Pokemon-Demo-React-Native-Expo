export interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[];
  height?: number;
  weight?: number;
  stats?: PokemonStat[];
  id?: number;
}
