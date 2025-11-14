import { Pokemon } from "../types/pokemon";

export const fetchPokemon = async (): Promise<Pokemon[]> => {
  try {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50");
    const data = await response.json();
    const results = data.results.map(async (p: any) => {
      const res = await fetch(p.url);
      const detailsData = await res.json();
      return {
        image: detailsData.sprites.front_default,
        imageBack: detailsData.sprites.back_default,
        name: p.name,
        types: detailsData.types,
        height: detailsData.height,
        weight: detailsData.weight,
        stats: detailsData.stats,
        id: detailsData.id,
      };
    });

    return await Promise.all(results);
  } catch {
    throw new Error("Failed to fetch Pokémon");
  }
};

export const filterPokemonList = (
  pokemon: Pokemon[],
  query: string
): Pokemon[] => {
  if (!query.trim()) {
    return pokemon;
  }
  return pokemon.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
};
