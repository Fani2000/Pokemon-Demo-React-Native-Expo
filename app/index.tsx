import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { PokemonCard } from "../components/PokemonCard";
import { SearchBar } from "../components/SearchBar";
import { styles } from "../styles/index";
import { Pokemon } from "../types/pokemon";
import { fetchPokemon, filterPokemonList } from "../utils/pokemon";

export default function Index() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [filteredPokemon, setFilteredPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadPokemon();
  }, []);

  useEffect(() => {
    setFilteredPokemon(filterPokemonList(pokemon, searchQuery));
  }, [pokemon, searchQuery]);

  const loadPokemon = async () => {
    try {
      const data = await fetchPokemon();
      setPokemon(data);
      setLoading(false);
    } catch {
      setError("Failed to fetch Pokémon");
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState error={error} />;
  }

  return (
    <View style={styles.container}>
      <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <FlatList
        data={filteredPokemon}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => <PokemonCard pokemon={item} />}
      />
    </View>
  );
}