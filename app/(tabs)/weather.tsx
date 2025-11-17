import { useState } from "react";
import { TextInput, View, Text, Button, ActivityIndicator } from "react-native";
import { Picker } from "@react-native-picker/picker";
// 3. App Thời Tiết (Weather App)
// Có ô nhập tên thành phố.
// Nhấn “Xem thời tiết” → gọi API thời tiết (Open-Meteo, không cần key).
// Hiển thị:
// Nhiệt độ hiện tại
// Tốc độ gió
// Nếu nhập trống → báo lỗi.
// Khi đang tải → hiển thị “Đang tải…”.
const CITIES = [
  {
    id: 1,
    name: "Hà Nội",
    latitude: 21.0285,
    longitude: 105.8542,
  },
  {
    id: 2,
    name: "TP. Hồ Chí Minh",
    latitude: 10.8231,
    longitude: 106.6297,
  },
  {
    id: 3,
    name: "Đà Nẵng",
    latitude: 16.0471,
    longitude: 108.2068,
  },
  {
    id: 4,
    name: "Berlin (Đức)",
    latitude: 52.52,
    longitude: 13.41,
  },
  {
    id: 5,
    name: "Tokyo (Nhật Bản)",
    latitude: 35.6762,
    longitude: 139.6503,
  },
];

export default function WeatherScreen() {
  const [city, setCity] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [weather, setWeather] = useState<any>(null);

  const fetchWeather = async () => {
    const cityWeather = CITIES.find((c) => c.id === city);
    if (!city) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${cityWeather?.latitude}&longitude=${cityWeather?.longitude}&current=temperature_2m,wind_speed_10m`
      );
      const data = await res.json();
      console.log(res);
      setWeather(data);
    } catch (error) {
      console.error("lỗi khi lấy dữ liệu thời tiết", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <View
        style={{ flex: 1, justifyContent: "center", alignContent: "center" }}
      >
        <Picker
          selectedValue={city}
          onValueChange={(any) => setCity(any)}
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            marginBottom: 20,
          }}
        >
          {CITIES.map((city) => (
            <Picker.Item key={city.id} label={city.name} value={city.id} />
          ))}
        </Picker>
        <Button title="Xem thời tiết" onPress={fetchWeather} />
        {/* Loading */}
        {loading && (
          <View>
            <ActivityIndicator />
            <Text>Đang tải...</Text>
          </View>
        )}

        {weather && (
          <View style={{ marginTop: 20 }}>
            <Text>Nhiệt độ hiện tại: {weather.current?.temperature_2m}°C</Text>
            <Text>Tốc độ gió: {weather.current?.wind_speed_10m} km/h</Text>
          </View>
        )}
      </View>
    </>
  );
}
