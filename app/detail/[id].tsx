// app/detail/[id].js
import { View, Text, StyleSheet, Image } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { mahasiswaList } from "../../data/mahasiswa";
import Animated, { FadeIn } from "react-native-reanimated";

export default function DetailMahasiswa() {
  const { id } = useLocalSearchParams();
  const data = mahasiswaList.find((mhs) => mhs.id.toString() === id);

  if (!data) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "red" }}>Data tidak ditemukan!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Ionicons
        name="arrow-back"
        size={28}
        color="#4E9F3D"
        style={{ marginBottom: 20 }}
        onPress={() => router.back()}
      />
      <Animated.Image
        entering={FadeIn.duration(600)}
        source={{ uri: data.foto }}
        style={styles.foto}
      />
      <Text style={styles.nama}>{data.nama}</Text>
      <Text style={styles.nim}>NIM: {data.nim}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F9F4",
    alignItems: "center",
    paddingTop: 40
  },
  foto: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "#4E9F3D",
    marginBottom: 20
  },
  nama: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E5128",
    marginBottom: 8
  },
  nim: {
    fontSize: 16,
    color: "#191A19"
  }
});
