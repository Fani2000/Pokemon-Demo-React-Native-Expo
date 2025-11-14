import { useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { PokemonDetails } from "../../components/PokemonDetails";
import { styles } from "../../styles/index";
import { Pokemon } from "../../types/pokemon";

export default function PokemonDetailsScreen() {
  const { name, pokemon: pokemonParam } = useLocalSearchParams();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPokemonDetails = useCallback(async () => {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name}`
      );
      const data = await response.json();
      setPokemon({
        name: data.name,
        image: data.sprites.front_default,
        imageBack: data.sprites.back_default,
        types: data.types,
        height: data.height,
        weight: data.weight,
        stats: data.stats,
        id: data.id,
      });
      setLoading(false);
    } catch {
      setError("Failed to fetch Pokémon details");
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    if (pokemonParam) {
      // Use passed Pokemon data if available
      try {
        const parsedPokemon = JSON.parse(pokemonParam as string);
        setPokemon(parsedPokemon);
        setLoading(false);
      } catch {
        // Fallback to fetching if parsing fails
        fetchPokemonDetails();
      }
    } else {
      // Fetch if no data was passed
      fetchPokemonDetails();
    }
  }, [name, pokemonParam, fetchPokemonDetails]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#F08030" />
      </View>
    );
  }

  if (error || !pokemon) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error || "Pokémon not found"}</Text>
      </View>
    );
  }

  return <PokemonDetails pokemon={pokemon} />;
}
