// app/index.js
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { mahasiswaList } from "../data/mahasiswa";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Daftar Mahasiswa</Text>
      <FlatList
        data={mahasiswaList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Link
            href={`/detail/${item.id}`}
            asChild
          >
            <TouchableOpacity style={styles.card}>
              <Ionicons name="person-circle-outline" size={28} color="#4E9F3D" />
              <Text style={styles.nama}>{item.nama}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F9F4",
    paddingHorizontal: 16,
    paddingTop: 40
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1E5128"
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D8E9A8",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  nama: {
    fontSize: 16,
    marginLeft: 10,
    color: "#191A19"
  }
});
