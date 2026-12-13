import React from "react";
import { View, Text, Image, ScrollView, StatusBar, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#101827" />
      <View style={styles.screen}>
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={styles.eyebrow}>MY PERSONAL SPACE</Text>
            <View style={styles.studentBadge}>
              <View style={styles.dot} />
              <Text style={styles.badgeText}>STUDENT</Text>
            </View>
          </View>

          <View style={styles.profileRow}>
            <View style={styles.avatarFrame}>
              <Image source={require("./assets/profile.png")} style={styles.profileImage} />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.greeting}>HELLO, I'M</Text>
              <Text style={styles.name}>Katsu</Text>
              <Text style={styles.course}>BS Information Technology</Text>
            </View>
          </View>
          <Text style={styles.tagline}>Learning today. Building tomorrow.</Text>
        </View>

        {/* SCROLLABLE BODY */}
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.body}
          showsVerticalScrollIndicator={false}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionLabel}>GET TO KNOW ME</Text>
            <View style={styles.line} />
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>About Me</Text>
            <Text style={styles.bodyText}>
              I am an Information Technology student who enjoys learning about
              technology, exploring creative ideas, and improving my skills.
              I believe every challenge is an opportunity to grow and become better.
            </Text>
          </View>

          <View style={styles.sectionRow}>
            <Text style={styles.sectionLabel}>THINGS I ENJOY</Text>
            <View style={styles.line} />
          </View>
          <View style={styles.hobbyGrid}>
            <View style={styles.hobbyCard}><Text style={styles.emoji}>📚</Text><Text style={styles.hobby}>Reading</Text></View>
            <View style={styles.hobbyCard}><Text style={styles.emoji}>🎧</Text><Text style={styles.hobby}>Music</Text></View>
            <View style={styles.hobbyCard}><Text style={styles.emoji}>🎮</Text><Text style={styles.hobby}>Gaming</Text></View>
            <View style={styles.hobbyCard}><Text style={styles.emoji}>🍳</Text><Text style={styles.hobby}>Cooking</Text></View>
            <View style={styles.hobbyCard}><Text style={styles.emoji}>🎬</Text><Text style={styles.hobby}>Movies</Text></View>
            <View style={styles.hobbyCard}><Text style={styles.emoji}>💻</Text><Text style={styles.hobby}>Technology</Text></View>
          </View>

          <View style={styles.sectionRow}>
            <Text style={styles.sectionLabel}>A LITTLE INSPIRATION</Text>
            <View style={styles.line} />
          </View>
          <View style={styles.photoCard}>
            <Image source={{ uri: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900" }}
              style={styles.onlineImage} resizeMode="cover" />
            <View style={styles.photoCaptionBox}>
              <Text style={styles.photoTitle}>Always Keep Exploring</Text>
              <Text style={styles.caption}>Online photo loaded from an image URL.</Text>
            </View>
          </View>

          <View style={styles.sectionRow}>
            <Text style={styles.sectionLabel}>MY GOALS</Text>
            <View style={styles.line} />
          </View>
          <View style={styles.goalCard}>
            <Text style={styles.goalIcon}>✦</Text>
            <View style={styles.goalContent}>
              <Text style={styles.cardTitle}>Keep Growing</Text>
              <Text style={styles.bodyText}>
                Finish my studies, strengthen my programming skills, create
                meaningful projects, and become a successful IT professional.
              </Text>
            </View>
          </View>
          <View style={styles.quoteCard}>
            <Text style={styles.quoteMark}>“</Text>
            <Text style={styles.quoteText}>Great things are built one small step at a time.</Text>
          </View>
        </ScrollView>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerLabel}>MADE WITH PURPOSE</Text>
          <Text style={styles.footerName}>© 2026 Katsu</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#101827" },
  screen: { flex: 1, backgroundColor: "#F3F6FB" },
  header: {
    backgroundColor: "#101827", paddingHorizontal: 22, paddingTop: 18,
    paddingBottom: 24, borderBottomLeftRadius: 28, borderBottomRightRadius: 28
  },
  headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 22 },
  eyebrow: { color: "#9AA9BF", fontSize: 10, fontWeight: "bold", letterSpacing: 2 },
  studentBadge: { flexDirection: "row", alignItems: "center", backgroundColor: "#1D3440", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#5EEAD4", marginRight: 6 },
  badgeText: { color: "#8DEBDD", fontSize: 9, fontWeight: "bold", letterSpacing: 1 },
  profileRow: { flexDirection: "row", alignItems: "center" },
  avatarFrame: { width: 100, height: 100, borderRadius: 50, padding: 4, borderWidth: 2, borderColor: "#5EEAD4", marginRight: 17 },
  profileImage: { width: "100%", height: "100%", borderRadius: 46 },
  profileInfo: { flex: 1 },
  greeting: { color: "#8DEBDD", fontSize: 10, fontWeight: "bold", letterSpacing: 2, marginBottom: 4 },
  name: { color: "#FFFFFF", fontSize: 29, fontWeight: "bold", marginBottom: 4 },
  course: { color: "#B8C4D6", fontSize: 12 },
  tagline: { color: "#D1D9E6", fontSize: 12, marginTop: 19, fontStyle: "italic" },
  scrollView: { flex: 1 },
  body: { paddingHorizontal: 20, paddingTop: 21, paddingBottom: 28 },
  sectionRow: { flexDirection: "row", alignItems: "center", marginTop: 8, marginBottom: 12 },
  sectionLabel: { color: "#64748B", fontSize: 10, fontWeight: "bold", letterSpacing: 1.5 },
  line: { flex: 1, height: 1, backgroundColor: "#DCE3EC", marginLeft: 12 },
  card: { backgroundColor: "#FFFFFF", padding: 18, borderRadius: 18, marginBottom: 20, borderWidth: 1, borderColor: "#E8EDF4" },
  cardTitle: { color: "#172337", fontSize: 17, fontWeight: "bold", marginBottom: 8 },
  bodyText: { color: "#5B687B", fontSize: 13, lineHeight: 21 },
  hobbyGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginBottom: 18 },
  hobbyCard: { width: "31.5%", minHeight: 92, backgroundColor: "#FFFFFF", borderRadius: 16, borderWidth: 1, borderColor: "#E8EDF4", alignItems: "center", justifyContent: "center", marginBottom: 10, paddingVertical: 12 },
  emoji: { fontSize: 24, marginBottom: 7 },
  hobby: { color: "#344256", fontSize: 11, fontWeight: "600" },
  photoCard: { backgroundColor: "#FFFFFF", borderRadius: 18, overflow: "hidden", marginBottom: 20, borderWidth: 1, borderColor: "#E8EDF4" },
  onlineImage: { width: "100%", height: 165, backgroundColor: "#DCE3EC" },
  photoCaptionBox: { padding: 14 },
  photoTitle: { color: "#172337", fontSize: 15, fontWeight: "bold", marginBottom: 4 },
  caption: { color: "#7B8798", fontSize: 11 },
  goalCard: { flexDirection: "row", alignItems: "flex-start", backgroundColor: "#E8F7F5", borderRadius: 18, padding: 17, marginBottom: 16, borderWidth: 1, borderColor: "#CDEDE7" },
  goalIcon: { color: "#0F9F91", fontSize: 25, marginRight: 13 },
  goalContent: { flex: 1 },
  quoteCard: { backgroundColor: "#172337", borderRadius: 18, padding: 18, marginBottom: 8 },
  quoteMark: { color: "#5EEAD4", fontSize: 32, fontWeight: "bold", lineHeight: 34 },
  quoteText: { color: "#FFFFFF", fontSize: 15, fontWeight: "600", lineHeight: 23 },
  footer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#101827", paddingHorizontal: 20, paddingVertical: 15 },
  footerLabel: { color: "#8DEBDD", fontSize: 9, fontWeight: "bold", letterSpacing: 1.4 },
  footerName: { color: "#B8C4D6", fontSize: 10 }
});
