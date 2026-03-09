import { Text, View } from "react-native";
import NetBalance from '../NetBalance'; // Adjust the import path as necessary

export default function Home() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <NetBalance />
    </View>
  );
}
