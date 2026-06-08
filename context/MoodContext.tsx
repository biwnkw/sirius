import { createContext, useContext, useState } from "react";

type Mood = {
  emoji: string;
  label: string;
  status: string;
  score: number;
  recommendation: string;
};

type MoodContextType = {
  mood: Mood;
  setMood: (mood: Mood) => void;
};

const defaultMood: Mood = {
  emoji: "🙂",
  label: "Estável",
  status: "Bem-estar equilibrado",
  score: 87,
  recommendation: "Continue mantendo sua rotina emocional da missão.",
};

const MoodContext = createContext<MoodContextType>({
  mood: defaultMood,
  setMood: () => {},
});

export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [mood, setMood] = useState<Mood>(defaultMood);

  return (
    <MoodContext.Provider value={{ mood, setMood }}>
      {children}
    </MoodContext.Provider>
  );
}

export function useMood() {
  return useContext(MoodContext);
}