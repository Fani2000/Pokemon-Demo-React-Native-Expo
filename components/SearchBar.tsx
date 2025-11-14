import { TextInput, View } from "react-native";
import { styles } from "../styles/index";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (text: string) => void;
}

export function SearchBar({ searchQuery, onSearchChange }: SearchBarProps) {
  return (
    <View style={styles.searchContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search Pokémon..."
        value={searchQuery}
        onChangeText={onSearchChange}
        placeholderTextColor="#999"
      />
    </View>
  );
}
