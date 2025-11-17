import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function CountScreen() {
  const [count, setCount] = useState(0);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text
        style={{
          fontWeight: "bold",
          fontSize: 20,
          marginBottom: 16,
        }}
      >
        Bạn đã nhấn: {count} lần
      </Text>

      <View style={{ marginBottom: 12 }}>
        <Button title="Nhấn vào tôi" onPress={() => setCount(count + 1)} />
      </View>

      <Button title="Reset" onPress={() => setCount(0)} />
    </View>
  );
}
