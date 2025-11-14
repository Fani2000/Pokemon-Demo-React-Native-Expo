import { useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import { styles } from "../styles/index";
import { Pokemon } from "../types/pokemon";
import { getBackgroundColor } from "../utils/colors";

interface PokemonCardProps {
  pokemon: Pokemon;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const router = useRouter();

  const handlePress = () => {
    router.push({
      pathname: "/pokemon/[name]",
      params: {
        name: pokemon.name,
        pokemon: JSON.stringify(pokemon),
      },
    });
  };

  return (
    <Pressable onPress={handlePress}>
      <View style={styles.cardContainer}>
        <View
          style={[
            styles.card,
            { backgroundColor: getBackgroundColor(pokemon.types) },
          ]}
        >
          <Text style={styles.pokemonName}>
            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
          </Text>
          <View style={styles.typeContainer}>
            {pokemon.types.map((type, index) => (
              <Text key={index} style={styles.typeBadge}>
                {type.type.name.toUpperCase()}
              </Text>
            ))}
          </View>
          <View style={styles.imagesContainer}>
            {pokemon.image && (
              <Image
                source={{ uri: pokemon.image }}
                style={styles.pokemonImage}
              />
            )}
            {pokemon.imageBack && (
              <Image
                source={{ uri: pokemon.imageBack }}
                style={styles.pokemonImage}
              />
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
}
