import { useMood } from "@/context/MoodContext";
import { router } from "expo-router";
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const { mood } = useMood();

  return (
    <ImageBackground
      source={require("../../assets/images/fundo.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.content}>
          <Image
            source={require("../../assets/images/logo.png")}
            style={styles.logoImage}
          />

          <View style={styles.missionDashboard}>
            <View style={styles.dashboardItem}>
              <Text style={styles.dashboardIcon}>📅</Text>
              <Text style={styles.dashboardLabel}>DIA DA MISSÃO</Text>
              <Text style={styles.dashboardNumber}>127</Text>
              <Text style={styles.dashboardText}>EM ÓRBITA</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.dashboardItem}>
              <Text style={styles.dashboardIcon}>👥</Text>
              <Text style={styles.dashboardLabel}>TRIPULAÇÃO</Text>
              <Text style={styles.dashboardNumber}>6</Text>
              <Text style={styles.dashboardText}>ASTRONAUTAS</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.dashboardItem}>
              <Text style={styles.dashboardIcon}>◎</Text>
              <Text style={styles.dashboardLabel}>ESTAÇÃO</Text>
              <Text style={styles.dashboardNumberSmall}>SIRIUS</Text>
              <Text style={styles.dashboardText}>ÓRBITA ESTÁVEL</Text>
            </View>
          </View>

          <View style={styles.statusCard}>
            <View style={styles.statusLeft}>
              <Text style={styles.moodEmoji}>{mood.emoji}</Text>
              <View>
                <Text style={styles.smallLabel}>HUMOR ATUAL</Text>
                <Text style={styles.statusText}>{mood.label.toUpperCase()}</Text>
                <Text style={styles.cardText}>{mood.status}</Text>
              </View>
            </View>

            <View style={styles.circle}>
              <Text style={styles.circleText}>{mood.score}%</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.actionCard, styles.purpleLine]}
            onPress={() => router.push("/mood")}
          >
            <View style={[styles.iconCircle, styles.purpleIcon]}>
              <Text style={styles.icon}>🧠</Text>
            </View>

            <View style={styles.actionTextArea}>
              <Text style={styles.actionTitle}>CHECK-IN EMOCIONAL</Text>
              <Text style={styles.actionSubtitle}>
                Registre como você está se sentindo
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, styles.cyanLine]}
            onPress={() => router.push("/breathing")}
          >
            <View style={[styles.iconCircle, styles.cyanIcon]}>
              <Text style={styles.icon}>🫁</Text>
            </View>

            <View style={styles.actionTextArea}>
              <Text style={styles.actionTitle}>RESPIRAÇÃO GUIADA</Text>
              <Text style={styles.actionSubtitle}>
                Reduza o estresse com uma pausa guiada
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, styles.orangeLine]}
            onPress={() => router.push("/wellness")}
          >
            <View style={[styles.iconCircle, styles.orangeIcon]}>
              <Text style={styles.icon}>📊</Text>
            </View>

            <View style={styles.actionTextArea}>
              <Text style={styles.actionTitle}>MONITORAR BEM-ESTAR</Text>
              <Text style={styles.actionSubtitle}>
                Veja tendências emocionais da missão
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.odsCard}>
            <Text style={styles.odsTitle}>ODS EM FOCO</Text>
            <Text style={styles.odsText}>ODS 3 — Saúde e Bem-estar</Text>
            <Text style={styles.odsText}>ODS 9 — Inovação e Infraestrutura</Text>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(3, 6, 23, 0.42)",
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 75,
    paddingBottom: 40,
  },
  logoImage: {
    width: 330,
    height: 135,
    alignSelf: "center",
    resizeMode: "contain",
    marginBottom: 18,
  },
  missionDashboard: {
    backgroundColor: "rgba(15, 23, 42, 0.78)",
    borderRadius: 24,
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
  },
  dashboardItem: {
    flex: 1,
    alignItems: "center",
  },
  dashboardIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  dashboardLabel: {
    color: "#CBD5E1",
    fontSize: 10,
    fontWeight: "900",
    textAlign: "center",
  },
  dashboardNumber: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900",
    marginTop: 4,
  },
  dashboardNumberSmall: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    marginTop: 10,
  },
  dashboardText: {
    color: "#CBD5E1",
    fontSize: 10,
    fontWeight: "700",
    textAlign: "center",
  },
  divider: {
    width: 1,
    height: 72,
    backgroundColor: "rgba(255,255,255,0.16)",
  },
  statusCard: {
    backgroundColor: "rgba(15, 23, 42, 0.82)",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(168, 85, 247, 0.45)",
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  moodEmoji: {
    fontSize: 42,
    marginRight: 14,
  },
  smallLabel: {
    color: "#CBD5E1",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1.4,
    marginBottom: 4,
  },
  statusText: {
    color: "#34D399",
    fontSize: 24,
    fontWeight: "900",
  },
  cardText: {
    color: "#CBD5E1",
    fontSize: 14,
    marginTop: 2,
    maxWidth: 180,
  },
  circle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 8,
    borderColor: "#A855F7",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  circleText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 18,
  },
  actionCard: {
    backgroundColor: "rgba(15, 23, 42, 0.84)",
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },
  purpleLine: {
    borderLeftWidth: 5,
    borderLeftColor: "#A855F7",
  },
  cyanLine: {
    borderLeftWidth: 5,
    borderLeftColor: "#22D3EE",
  },
  orangeLine: {
    borderLeftWidth: 5,
    borderLeftColor: "#FB923C",
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  purpleIcon: {
    backgroundColor: "rgba(168, 85, 247, 0.9)",
  },
  cyanIcon: {
    backgroundColor: "rgba(34, 211, 238, 0.78)",
  },
  orangeIcon: {
    backgroundColor: "rgba(251, 146, 60, 0.9)",
  },
  icon: {
    fontSize: 30,
  },
  actionTextArea: {
    flex: 1,
  },
  actionTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
    letterSpacing: 0.7,
  },
  actionSubtitle: {
    color: "#CBD5E1",
    fontSize: 14,
    marginTop: 4,
    lineHeight: 20,
  },
  arrow: {
    color: "#CBD5E1",
    fontSize: 36,
    marginLeft: 8,
  },
  odsCard: {
    backgroundColor: "rgba(15, 23, 42, 0.76)",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(168, 85, 247, 0.35)",
    marginTop: 6,
  },
  odsTitle: {
    color: "#C084FC",
    fontWeight: "900",
    marginBottom: 8,
  },
  odsText: {
    color: "#FFFFFF",
    marginTop: 4,
  },
});