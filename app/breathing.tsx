import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    Animated,
    ImageBackground,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const phases = [
  { label: "INSPIRE", duration: 4, scale: 1.35 },
  { label: "SEGURE", duration: 4, scale: 1.35 },
  { label: "EXPIRE", duration: 4, scale: 0.85 },
];

export default function BreathingScreen() {
  const scale = useRef(new Animated.Value(1)).current;
  const [started, setStarted] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [seconds, setSeconds] = useState(4);

  useEffect(() => {
    if (!started) return;

    const phase = phases[phaseIndex];

    Animated.timing(scale, {
      toValue: phase.scale,
      duration: phase.duration * 1000,
      useNativeDriver: true,
    }).start();

    setSeconds(phase.duration);

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setPhaseIndex((current) => (current + 1) % phases.length);
          return phase.duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [started, phaseIndex]);

  const currentPhase = phases[phaseIndex];

  return (
    <ImageBackground
      source={require("../assets/images/fundo.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Respiração Guiada</Text>
        <Text style={styles.subtitle}>
          Técnica 4 · 4 · 4 para reduzir estresse em missão
        </Text>

        <View style={styles.centerArea}>
          <Animated.View
            style={[
              styles.circle,
              {
                transform: [{ scale }],
              },
            ]}
          >
            <Text style={styles.phase}>{started ? currentPhase.label : "PRONTO"}</Text>
            <Text style={styles.seconds}>{started ? seconds : "4"}</Text>
          </Animated.View>
        </View>

        <Text style={styles.instruction}>
          {started
            ? "Acompanhe o ritmo do círculo e mantenha a respiração controlada."
            : "Toque em iniciar e acompanhe a expansão do círculo."}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setStarted(true);
            setPhaseIndex(0);
          }}
        >
          <Text style={styles.buttonText}>
            {started ? "Reiniciar sessão" : "Iniciar sessão"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={() => router.back()}>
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
    marginBottom: 44,
    lineHeight: 22,
  },
  centerArea: {
    alignItems: "center",
    justifyContent: "center",
    height: 270,
  },
  circle: {
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: "rgba(168, 85, 247, 0.35)",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.7)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#A855F7",
    shadowOpacity: 0.9,
    shadowRadius: 30,
  },
  phase: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: 2,
  },
  seconds: {
    color: "#FFFFFF",
    fontSize: 62,
    fontWeight: "900",
    marginTop: 4,
  },
  instruction: {
    color: "#CBD5E1",
    textAlign: "center",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  button: {
    backgroundColor: "#A855F7",
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
  },
  secondaryButton: {
    alignItems: "center",
    marginTop: 16,
  },
  secondaryText: {
    color: "#CBD5E1",
    fontWeight: "700",
  },
});