import { useMood } from "@/context/MoodContext";
import { router } from "expo-router";
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function WellnessScreen() {
  const { mood } = useMood();

  return (
    <ImageBackground
      source={require("../assets/images/fundo.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Monitoramento</Text>
        <Text style={styles.subtitle}>Bem-estar emocional da missão</Text>

        <View style={styles.scoreCard}>
          <Text style={styles.label}>PONTUAÇÃO ATUAL</Text>
          <Text style={styles.score}>{mood.score}%</Text>
          <Text style={styles.status}>
            {mood.emoji} {mood.status}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Humor registrado</Text>
          <Text style={styles.cardText}>
            {mood.emoji} {mood.label}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recomendação SIRIUS</Text>
          <Text style={styles.recommendation}>
            {mood.recommendation}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/breathing")}
        >
          <Text style={styles.buttonText}>Iniciar respiração guiada</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.secondaryText}>Voltar</Text>
        </TouchableOpacity>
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
    backgroundColor: "rgba(3, 6, 23, 0.58)",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center",
  },
  subtitle: {
    color: "#CBD5E1",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
  },
  scoreCard: {
    backgroundColor: "rgba(15, 23, 42, 0.84)",
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(168,85,247,0.5)",
    alignItems: "center",
    marginBottom: 18,
  },
  label: {
    color: "#C084FC",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1.6,
  },
  score: {
    color: "#FFFFFF",
    fontSize: 64,
    fontWeight: "900",
    marginTop: 8,
  },
  status: {
    color: "#34D399",
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
  },
  card: {
    backgroundColor: "rgba(15, 23, 42, 0.82)",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    marginBottom: 14,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
    marginBottom: 8,
  },
  cardText: {
    color: "#CBD5E1",
    fontSize: 18,
  },
  recommendation: {
    color: "#CBD5E1",
    fontSize: 16,
    lineHeight: 23,
  },
  button: {
    backgroundColor: "#A855F7",
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
  },
  secondaryButton: {
    alignItems: "center",
    marginTop: 14,
  },
  secondaryText: {
    color: "#CBD5E1",
    fontWeight: "700",
  },
});