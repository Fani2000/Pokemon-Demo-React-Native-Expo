import { Image, ScrollView, Text, View } from "react-native";
import { styles } from "../styles/index";
import { Pokemon } from "../types/pokemon";
import { getBackgroundColor } from "../utils/colors";

interface PokemonDetailsProps {
  pokemon: Pokemon;
}

export function PokemonDetails({ pokemon }: PokemonDetailsProps) {
  const backgroundColor = getBackgroundColor(pokemon.types);

  return (
    <ScrollView style={styles.detailsContainer}>
      {/* Header */}
      <View style={[styles.detailsHeader, { backgroundColor }]}>
        <Text style={styles.detailsTitle}>
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
        </Text>
        <Text style={styles.detailsSubtitle}>
          #{String(pokemon.id).padStart(3, "0")}
        </Text>
      </View>

      {/* Image */}
      <View style={styles.detailsImageContainer}>
        <Image
          source={{ uri: pokemon.image || "" }}
          style={styles.detailsImage}
        />
      </View>

      {/* Main Content */}
      <View style={styles.detailsContent}>
        {/* Types */}
        <View style={styles.detailsSection}>
          <Text style={styles.detailsSectionTitle}>Type</Text>
          <View style={styles.detailsInfoGrid}>
            {pokemon.types.map((type, index) => (
              <View key={index} style={styles.detailsInfoCard}>
                <Text style={styles.detailsInfoValue}>
                  {type.type.name.charAt(0).toUpperCase() +
                    type.type.name.slice(1)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Physical Info */}
        <View style={styles.detailsSection}>
          <Text style={styles.detailsSectionTitle}>Physical Info</Text>
          <View style={styles.detailsInfoGrid}>
            <View style={styles.detailsInfoCard}>
              <Text style={styles.detailsInfoLabel}>Height</Text>
              <Text style={styles.detailsInfoValue}>
                {pokemon.height ? (pokemon.height / 10).toFixed(1) : "N/A"} m
              </Text>
            </View>
            <View style={styles.detailsInfoCard}>
              <Text style={styles.detailsInfoLabel}>Weight</Text>
              <Text style={styles.detailsInfoValue}>
                {pokemon.weight ? (pokemon.weight / 10).toFixed(1) : "N/A"} kg
              </Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        {pokemon.stats && pokemon.stats.length > 0 && (
          <View style={styles.detailsSection}>
            <Text style={styles.detailsSectionTitle}>Stats</Text>
            {pokemon.stats.map((stat, index) => (
              <View key={index} style={styles.statsRow}>
                <Text style={styles.statsLabel}>
                  {stat.stat.name
                    .toUpperCase()
                    .replace("-", " ")
                    .substring(0, 3)}
                </Text>
                <View style={styles.statsBar}>
                  <View
                    style={[
                      styles.statsFill,
                      { width: `${(stat.base_stat / 255) * 100}%` },
                    ]}
                  />
                </View>
                <Text style={styles.statsValue}>{stat.base_stat}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}
