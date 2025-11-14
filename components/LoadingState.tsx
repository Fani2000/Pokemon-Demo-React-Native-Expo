import { ActivityIndicator, View } from "react-native";
import { styles } from "../styles/index";

export function LoadingState() {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#F08030" />
    </View>
  );
}
