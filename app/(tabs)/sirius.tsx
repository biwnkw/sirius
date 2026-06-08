import { useState } from "react";
import {
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useMood } from "@/context/MoodContext";
import { router } from "expo-router";

type Message = {
  from: "user" | "sirius";
  text: string;
};

type ChatContext =
  | "neutral"
  | "anxiety"
  | "stress"
  | "sadness"
  | "family"
  | "friends"
  | "luna"
  | "music"
  | "strokes"
  | "books"
  | "memory"
  | "terralink";

export default function SiriusScreen() {
  const { mood } = useMood();

  const [input, setInput] = useState("");
  const [chatContext, setChatContext] = useState<ChatContext>("neutral");

  const [messages, setMessages] = useState<Message[]>([
    {
      from: "sirius",
      text: "Olá. Como posso te ajudar hoje?",
    },
  ]);

  function normalize(text: string) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function hasAny(msg: string, words: string[]) {
    return words.some((word) => msg.includes(normalize(word)));
  }

  function getResponse(text: string) {
    const msg = normalize(text);

    if (["oi", "ola", "olá", "hello", "hey", "e ai", "e aí"].includes(msg)) {
      setChatContext("neutral");
      return "Olá. Como posso te ajudar hoje?";
    }

    if (
      hasAny(msg, [
        "mudar de assunto",
        "outro assunto",
        "vamos falar de outra coisa",
        "falar de outra coisa",
      ])
    ) {
      setChatContext("neutral");
      return "Claro. Sobre o que você quer conversar agora? Podemos falar sobre música, livros, TerraLink, Luna, amigos, família ou como você está se sentindo.";
    }

    if (
      hasAny(msg, [
        "estou ansiosa",
        "estou ansioso",
        "ansiosa",
        "ansioso",
        "ansiedade",
        "nervosa",
        "nervoso",
        "preocupada",
        "preocupado",
        "medo",
      ])
    ) {
      setChatContext("anxiety");
      return "Entendo. A ansiedade pode aparecer quando a mente tenta antecipar problemas ou quando sentimos falta de controle. Em uma missão longa, isso pode ficar mais intenso por causa da distância da Terra, da rotina fechada e da pressão emocional. Existe um motivo específico para essa ansiedade? Família, saudade dos amigos, saudade do seu animalzinho, missão ou outra coisa?";
    }

    if (
      hasAny(msg, [
        "estou estressada",
        "estou estressado",
        "estressada",
        "estressado",
        "estresse",
        "sobrecarregada",
        "sobrecarregado",
        "pressao",
        "pressão",
        "cansada",
        "cansado",
      ])
    ) {
      setChatContext("stress");
      return "Entendo. O estresse pode ser uma resposta do corpo quando tudo parece urgente ao mesmo tempo. Vamos separar isso com calma. Esse estresse está mais ligado à missão, à família, aos amigos, à Luna, ao cansaço ou a algum pensamento repetitivo?";
    }

    if (
      hasAny(msg, [
        "triste",
        "mal",
        "sozinha",
        "sozinho",
        "solidão",
        "solidao",
        "vazio",
        "desanimada",
        "desanimado",
      ])
    ) {
      setChatContext("sadness");
      return "Sinto que hoje está pesado. Você não precisa resolver tudo agora. Podemos começar por uma lembrança segura: sua família, seus amigos na praia, a Luna, uma música ou uma memória feliz. O que você prefere?";
    }

    if (
      hasAny(msg, [
        "familia",
        "família",
        "mae",
        "mãe",
        "pai",
        "irma",
        "irmã",
        "irmao",
        "irmão",
        "casa",
      ])
    ) {
      setChatContext("family");

      if (
        chatContext === "anxiety" ||
        chatContext === "stress" ||
        chatContext === "sadness"
      ) {
        return "A distância da família pode aumentar bastante a ansiedade e o estresse em uma missão longa. Existe uma pessoa específica ou uma lembrança de casa que veio à sua mente agora?";
      }

      return "Família costuma representar segurança, rotina e pertencimento. Qual momento específico te lembra mais sua família? Um almoço, uma conversa, uma viagem ou algum detalhe simples de casa?";
    }

    if (
      hasAny(msg, [
        "amigos",
        "amigas",
        "meus amigos",
        "minhas amigas",
        "praia",
        "grupo",
      ])
    ) {
      setChatContext("friends");

      if (
        chatContext === "anxiety" ||
        chatContext === "stress" ||
        chatContext === "sadness"
      ) {
        return "Entendi. Sentir falta dos amigos pode deixar a missão mais solitária. Lembro que há uma imagem do seu grupo de amigos na praia no TerraLink. Qual lembrança você tem desse dia?";
      }

      return "Seus amigos na praia estão registrados no TerraLink. Que lembrança você tem desse grupo? Foi um dia divertido, tranquilo, engraçado ou especial de algum jeito?";
    }

    if (
      hasAny(msg, [
        "luna",
        "gata",
        "gato",
        "animal",
        "animalzinho",
        "pet",
        "meu gato",
        "minha gata",
      ])
    ) {
      setChatContext("luna");

      if (
        chatContext === "anxiety" ||
        chatContext === "stress" ||
        chatContext === "sadness" ||
        chatContext === "family"
      ) {
        return "Lembro da Luna. Ela aparece no TerraLink como uma lembrança afetiva da Terra. Animais de estimação costumam trazer sensação de casa e rotina. Qual foi um momento especial que você viveu com ela?";
      }

      return "A Luna está salva nas lembranças do TerraLink. Qual memória dela te traz mais conforto: o dia em que ela chegou, um momento engraçado ou alguma rotina de vocês?";
    }

    if (
      hasAny(msg, [
        "quero ver fotos",
        "ver fotos",
        "quero lembrancas",
        "quero lembranças",
        "ver lembrancas",
        "ver lembranças",
        "abrir fotos",
        "abrir terralink",
        "terralink",
      ])
    ) {
      setChatContext("terralink");
      return "Boa escolha. O TerraLink reúne imagens e recados da Terra. Você pode rever a família, seus amigos na praia ou a Luna. Depois, escreva um comentário sobre o que essa lembrança te fez sentir.";
    }

    if (
      hasAny(msg, [
        "quero contar",
        "vou contar",
        "posso contar",
        "lembranca",
        "lembrança",
        "um dia",
        "teve um dia",
        "aconteceu",
      ])
    ) {
      setChatContext("memory");

      if (chatContext === "friends") {
        return "Pode me contar. Quero entender essa lembrança com seus amigos. O que aconteceu nesse dia e por que ele ficou marcado para você?";
      }

      if (chatContext === "luna") {
        return "Pode me contar. Qual foi esse momento especial com a Luna? Foi o dia em que ela chegou, uma brincadeira, um costume dela ou alguma cena que te dá saudade?";
      }

      if (chatContext === "family") {
        return "Pode me contar. Qual momento específico te lembra sua família? Um almoço, uma conversa, uma comemoração ou uma situação simples do dia a dia?";
      }

      return "Pode me contar. Quero ouvir essa lembrança. Quem estava com você e por que esse momento foi importante?";
    }

    if (chatContext === "memory") {
      return "Essa lembrança parece importante para você. Guardar momentos assim ajuda a manter uma conexão emocional com a Terra, mesmo durante o isolamento da missão. Você gostaria de registrar isso como comentário no TerraLink?";
    }

    if (
      chatContext === "friends" &&
      !hasAny(msg, ["sim", "nao", "não", "terralink", "foto", "fotos"])
    ) {
      return "Nossa, esse dia com seus amigos parece ter sido uma lembrança leve e importante. Momentos assim ajudam a mente a sair um pouco da pressão da missão. Você gostaria de rever a foto deles no TerraLink ou me contar mais sobre esse dia?";
    }

    if (
      chatContext === "luna" &&
      !hasAny(msg, ["sim", "nao", "não", "terralink", "foto", "fotos"])
    ) {
      return "Esse momento com a Luna tem um valor afetivo forte. Animais de estimação costumam marcar a rotina de um jeito simples, mas muito profundo. Você gostaria de rever a imagem dela no TerraLink?";
    }

    if (
      chatContext === "family" &&
      !hasAny(msg, ["sim", "nao", "não", "terralink", "foto", "fotos"])
    ) {
      return "Essa memória de família parece trazer sensação de casa. Durante uma missão longa, lembrar desses vínculos pode ajudar a diminuir a solidão. Você gostaria de ver fotos da família no TerraLink?";
    }

    if (
      hasAny(msg, [
        "banda",
        "musica",
        "música",
        "artista",
        "quero falar de banda",
        "vamos falar de banda",
      ])
    ) {
      setChatContext("music");
      return "Claro. Qual é sua banda ou artista favorito?";
    }

    if (hasAny(msg, ["the strokes", "strokes"])) {
      setChatContext("strokes");
      return "The Strokes é uma banda de rock formada em Nova York em 1998. A formação clássica tem Julian Casablancas nos vocais, Nick Valensi e Albert Hammond Jr. nas guitarras, Nikolai Fraiture no baixo e Fabrizio Moretti na bateria. Eles ficaram muito conhecidos pelo álbum “Is This It”, que marcou o revival do rock dos anos 2000. Qual é sua música favorita deles?";
    }

    if (
      hasAny(msg, [
        "ode to the mets",
        "odd to the met",
        "ode to mets",
        "ode",
        "mets",
      ])
    ) {
      setChatContext("strokes");
      return "“Ode To The Mets” é uma ótima escolha. Ela tem um clima melancólico, calmo e introspectivo, muito bom para desacelerar e organizar pensamentos. The Strokes também ganhou o Grammy de Melhor Álbum de Rock em 2021 com “The New Abnormal”, álbum em que essa música aparece. Essa música te lembra alguma pessoa, fase ou sentimento específico?";
    }

    if (
      chatContext === "strokes" &&
      !hasAny(msg, ["sim", "nao", "não", "outra", "mudar"])
    ) {
      return "Faz sentido. Música costuma funcionar como uma âncora emocional. Quando uma música te lembra uma fase ou uma pessoa, ela pode ajudar a processar sentimentos difíceis sem precisar explicar tudo de uma vez. Você quer continuar falando de música ou mudar de assunto?";
    }

    if (
      hasAny(msg, [
        "livro",
        "livros",
        "autoajuda",
        "auto ajuda",
        "leitura",
        "ler",
      ])
    ) {
      setChatContext("books");
      return "Posso sugerir alguns livros conhecidos de bem-estar e desenvolvimento pessoal: “O Poder do Agora”, de Eckhart Tolle; “Hábitos Atômicos”, de James Clear; “A Coragem de Ser Imperfeito”, de Brené Brown; “O Milagre da Manhã”, de Hal Elrod; e “Talvez Você Deva Conversar com Alguém”, de Lori Gottlieb. Você quer algo mais para ansiedade, rotina, autoestima ou reflexão?";
    }

    if (chatContext === "books") {
      if (hasAny(msg, ["ansiedade", "ansiosa", "ansioso"])) {
        return "Para ansiedade, eu sugeriria “O Poder do Agora”, porque ele trabalha presença e atenção ao momento atual. Também pode ajudar combinar leitura com respiração guiada.";
      }

      if (hasAny(msg, ["rotina", "habito", "hábito", "disciplina"])) {
        return "Para rotina, “Hábitos Atômicos” é uma boa escolha. Ele fala sobre mudanças pequenas e consistentes, algo útil em missões longas onde a rotina sustenta o bem-estar.";
      }

      if (hasAny(msg, ["autoestima", "vergonha", "emocional"])) {
        return "Para acolhimento emocional, “A Coragem de Ser Imperfeito” é uma sugestão forte. Ele fala sobre vulnerabilidade, autocompaixão e aceitação.";
      }

      return "Se você quiser algo mais calmo e reflexivo, eu escolheria “O Poder do Agora”. Se quiser algo prático para rotina, “Hábitos Atômicos”.";
    }

    if (
      hasAny(msg, [
        "missao",
        "missão",
        "trabalho",
        "rotina",
        "responsabilidade",
        "pressao da missao",
        "pressão da missão",
      ])
    ) {
      return "A pressão da missão pode fazer tudo parecer maior do que é. Tente focar no próximo passo pequeno, não no peso inteiro da responsabilidade. Uma sessão curta de respiração guiada pode ajudar seu corpo a sair do modo de alerta.";
    }

    if (hasAny(msg, ["sim", "quero", "pode ser", "abrir"])) {
      if (
        chatContext === "family" ||
        chatContext === "friends" ||
        chatContext === "luna" ||
        chatContext === "terralink"
      ) {
        return "Boa escolha. Abra o TerraLink e escolha a lembrança que mais combina com o que você está sentindo agora: família, amigos na praia ou Luna.";
      }

      if (chatContext === "anxiety" || chatContext === "stress") {
        return "Então recomendo começar com uma sessão curta de respiração guiada: inspire por 4 segundos, segure por 4 e expire por 4. Depois volte aqui e me conte se a intensidade diminuiu.";
      }

      return "Certo. Vamos seguir com calma. Me conte um pouco mais.";
    }

    if (hasAny(msg, ["nao", "não", "agora nao", "agora não"])) {
      return "Tudo bem. Não precisamos forçar nada. Podemos conversar sobre algo mais leve: música, livros, amigos, Luna, comida favorita ou uma lembrança engraçada.";
    }

    if (mood.score < 50) {
      return `Seu monitoramento está em ${mood.score}%, indicando atenção emocional. Podemos escolher um caminho agora: respiração guiada, TerraLink, música ou uma conversa sobre o que está pesando.`;
    }

    if (mood.score < 70) {
      return `Seu estado atual indica ${mood.status.toLowerCase()}. Posso te ajudar com uma pausa, uma memória positiva, uma sugestão de música ou uma leitura leve.`;
    }

    return "Entendi. Me conte um pouco mais. Isso está mais ligado à missão, à saudade da Terra, ao cansaço, à família, aos amigos ou a alguma emoção específica?";
  }

  function sendMessage() {
    if (!input.trim()) return;

    const userMessage: Message = {
      from: "user",
      text: input,
    };

    const siriusMessage: Message = {
      from: "sirius",
      text: getResponse(input),
    };

    setMessages((prev) => [...prev, userMessage, siriusMessage]);
    setInput("");
  }

  return (
    <ImageBackground
      source={require("../../assets/images/fundo.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Image source={require("../../assets/images/logo.png")} style={styles.logo} />

        <View style={styles.statusCard}>
          <Text style={styles.statusLabel}>MONITORAMENTO ATUAL</Text>
          <Text style={styles.statusText}>
            {mood.emoji} {mood.label} · {mood.score}%
          </Text>
          <Text style={styles.statusSubtext}>{mood.status}</Text>
        </View>

        <ScrollView style={styles.chat} contentContainerStyle={styles.chatContent}>
          {messages.map((message, index) => (
            <View
              key={index}
              style={[
                styles.messageBubble,
                message.from === "user" ? styles.userBubble : styles.siriusBubble,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  message.from === "user" ? styles.userText : styles.siriusText,
                ]}
              >
                {message.text}
              </Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => setInput("Estou ansiosa")}
          >
            <Text style={styles.quickText}>Ansiedade</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => setInput("Estou com saudade da Luna")}
          >
            <Text style={styles.quickText}>Luna</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => router.push("/terralink")}
          >
            <Text style={styles.quickText}>TerraLink</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Escreva para SIRIUS..."
            placeholderTextColor="#94A3B8"
            value={input}
            onChangeText={setInput}
            multiline
          />

          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(3,6,23,0.58)",
    paddingHorizontal: 18,
    paddingTop: 58,
    paddingBottom: 10,
  },
  logo: {
    width: 250,
    height: 95,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 8,
  },
  statusCard: {
    backgroundColor: "rgba(15,23,42,0.82)",
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(168,85,247,0.45)",
    marginBottom: 10,
  },
  statusLabel: {
    color: "#C084FC",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1.3,
  },
  statusText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 4,
  },
  statusSubtext: {
    color: "#CBD5E1",
    fontSize: 13,
    marginTop: 3,
  },
  chat: {
    flex: 1,
  },
  chatContent: {
    paddingVertical: 10,
  },
  messageBubble: {
    padding: 14,
    borderRadius: 18,
    marginBottom: 10,
    maxWidth: "86%",
  },
  siriusBubble: {
    backgroundColor: "rgba(15,23,42,0.88)",
    borderWidth: 1,
    borderColor: "rgba(168,85,247,0.35)",
    alignSelf: "flex-start",
  },
  userBubble: {
    backgroundColor: "rgba(168,85,247,0.92)",
    alignSelf: "flex-end",
  },
  messageText: {
    fontSize: 15,
    lineHeight: 21,
  },
  siriusText: {
    color: "#E5E7EB",
  },
  userText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  quickActions: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  quickButton: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.86)",
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  quickText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },
  inputArea: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "rgba(15,23,42,0.9)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(168,85,247,0.35)",
    padding: 8,
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    minHeight: 42,
    maxHeight: 90,
    paddingHorizontal: 10,
    paddingVertical: 10,
    fontSize: 15,
  },
  sendButton: {
    backgroundColor: "#A855F7",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  sendText: {
    color: "#FFFFFF",
    fontWeight: "900",
  },
});