import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";
import { useMemo, useRef, useState } from "react";
import { PanResponder, Pressable, StyleSheet, Text, View } from "react-native";

const tabs = ["Home", "Search", "Library", "Profile"] as const;

export default function App() {
  const [activeTab, setActiveTab] = useState(0);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_evt, gesture) => Math.abs(gesture.dx) > 20,
      onPanResponderRelease: async (_evt, gesture) => {
        if (gesture.dx > 40 && activeTab > 0) {
          setActiveTab((prev) => prev - 1);
          await Haptics.selectionAsync();
        }
        if (gesture.dx < -40 && activeTab < tabs.length - 1) {
          setActiveTab((prev) => prev + 1);
          await Haptics.selectionAsync();
        }
      }
    })
  ).current;

  const tabContent = useMemo(() => {
    switch (tabs[activeTab]) {
      case "Home":
        return "Trending · New Releases · Daily Mix";
      case "Search":
        return "Smart autocomplete for songs, artists, playlists";
      case "Library":
        return "Favorites · Offline downloads · Recently played";
      case "Profile":
        return "Stats chart · Activity feed · Creator dashboard";
      default:
        return "Aurora";
    }
  }, [activeTab]);

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <StatusBar style="light" />
      <Text style={styles.brand}>Aurora Music</Text>
      <Text style={styles.title}>{tabs[activeTab]}</Text>
      <Text style={styles.subtitle}>{tabContent}</Text>

      <View style={styles.playerCard}>
        <Text style={styles.playerTitle}>Mini Player</Text>
        <Text style={styles.playerText}>Swipe left/right to navigate tabs</Text>
        <Text style={styles.playerText}>Gesture control + haptic feedback enabled</Text>
      </View>

      <View style={styles.tabBar}>
        {tabs.map((tab, index) => (
          <Pressable
            key={tab}
            onPress={async () => {
              setActiveTab(index);
              await Haptics.selectionAsync();
            }}
            style={[styles.tabButton, index === activeTab && styles.tabButtonActive]}
          >
            <Text style={[styles.tabText, index === activeTab && styles.tabTextActive]}>{tab}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#070A16",
    paddingHorizontal: 20,
    paddingTop: 70
  },
  brand: {
    color: "#8CEBFF",
    fontSize: 14,
    letterSpacing: 1.2,
    marginBottom: 10
  },
  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "700"
  },
  subtitle: {
    color: "#B7C0D9",
    marginTop: 8,
    marginBottom: 22
  },
  playerCard: {
    backgroundColor: "rgba(36, 44, 72, 0.55)",
    borderColor: "rgba(118, 240, 255, 0.3)",
    borderWidth: 1,
    borderRadius: 20,
    padding: 16
  },
  playerTitle: {
    color: "white",
    fontWeight: "700",
    marginBottom: 8
  },
  playerText: {
    color: "#D9DEEF",
    fontSize: 13,
    marginBottom: 4
  },
  tabBar: {
    marginTop: "auto",
    flexDirection: "row",
    backgroundColor: "rgba(7, 10, 22, 0.9)",
    borderColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderRadius: 18,
    padding: 6,
    marginBottom: 20
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    borderRadius: 12,
    paddingVertical: 10
  },
  tabButtonActive: {
    backgroundColor: "rgba(67, 225, 255, 0.18)"
  },
  tabText: {
    color: "#8A93AF",
    fontSize: 12,
    fontWeight: "600"
  },
  tabTextActive: {
    color: "#DFFBFF"
  }
});
