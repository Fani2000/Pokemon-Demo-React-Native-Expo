import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerTitle: "Pokédex 🔥",
          headerTitleAlign: "center",
          headerStyle: {
            backgroundColor: "#F08030",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 18,
          },
        }}
      />
      <Stack.Screen
        name="pokemon/[name]"
        options={({ route }) => {
          const name = (route?.params as any)?.name;
          const displayName = name
            ? name.charAt(0).toUpperCase() + name.slice(1)
            : "Pokémon Details";

          return {
            headerTitle: displayName,
            headerTitleAlign: "center",
            headerStyle: {
              backgroundColor: "#F5F5F5",
            },
            headerTintColor: "#333",
            headerTitleStyle: {
              fontWeight: "bold",
              fontSize: 18,
            },
          };
        }}
      />
    </Stack>
  );
}
