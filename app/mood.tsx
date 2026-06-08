import { useMood } from "@/context/MoodContext";
import { router } from "expo-router";
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const moods = [
  {
    emoji: "😁",
    label: "Excelente",
    status: "Bem-estar elevado",
    score: 96,
    recommendation: "Seu estado emocional está positivo. Mantenha a rotina de descanso e conexão com a equipe.",
  },
  {
    emoji: "🙂",
    label: "Bem",
    status: "Bem-estar estável",
    score: 87,
    recommendation: "Continue acompanhando seu humor e mantendo pequenas pausas durante a missão.",
  },
  {
    emoji: "😐",
    label: "Neutro",
    status: "Atenção leve",
    score: 72,
    recommendation: "Faça uma pausa breve e registre seus pensamentos no próximo check-in.",
  },
  {
    emoji: "😔",
    label: "Triste",
    status: "Atenção emocional",
    score: 54,
    recommendation: "Recomendamos uma sessão de respiração guiada e contato com mensagens da Terra.",
  },
  {
    emoji: "😣",
    label: "Estressado",
    status: "Sobrecarga detectada",
    score: 41,
    recommendation: "Faça uma sessão de respiração agora. Reduza estímulos e priorize descanso.",
  },
];

export default function MoodScreen() {
  const { mood, setMood } = useMood();

  return (
    <ImageBackground
      source={require("../assets/images/fundo.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Check-in Emocional</Text>

        <Text style={styles.subtitle}>
          Como você está se sentindo hoje?
        </Text>

        <View style={styles.emotions}>
          {moods.map((item) => {
            const selected = mood.label === item.label;

            return (
              <TouchableOpacity
                key={item.label}
                style={[styles.emojiCard, selected && styles.selectedCard]}
                onPress={() => setMood(item)}
              >
                <Text style={styles.emojiText}>{item.emoji}</Text>
                <Text style={styles.emojiLabel}>{item.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>HUMOR REGISTRADO</Text>
          <Text style={styles.resultMood}>
            {mood.emoji} {mood.label}
          </Text>
          <Text style={styles.resultStatus}>{mood.status}</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/wellness")}
        >
          <Text style={styles.buttonText}>Ver monitoramento</Text>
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
    backgroundColor: "rgba(3, 6, 23, 0.55)",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    color: "#CBD5E1",
    textAlign: "center",
    marginBottom: 32,
    fontSize: 16,
  },
  emotions: {
    gap: 12,
  },
  emojiCard: {
    backgroundColor: "rgba(15, 23, 42, 0.82)",
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    flexDirection: "row",
    alignItems: "center",
  },
  selectedCard: {
    borderColor: "#A855F7",
    backgroundColor: "rgba(88, 28, 135, 0.72)",
  },
  emojiText: {
    fontSize: 30,
    marginRight: 16,
  },
  emojiLabel: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
  resultCard: {
    backgroundColor: "rgba(15, 23, 42, 0.84)",
    borderRadius: 24,
    padding: 20,
    marginTop: 22,
    borderWidth: 1,
    borderColor: "rgba(168,85,247,0.45)",
  },
  resultLabel: {
    color: "#C084FC",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  resultMood: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "900",
    marginTop: 8,
  },
  resultStatus: {
    color: "#CBD5E1",
    marginTop: 6,
    fontSize: 15,
  },
  button: {
    backgroundColor: "#A855F7",
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 22,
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