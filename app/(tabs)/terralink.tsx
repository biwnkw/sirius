import { useState } from "react";
import {
    FlatList,
    Image,
    ImageBackground,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const memories = [
  {
    id: "1",
    title: "Família",
    image: require("../../assets/images/familia.jpg"),
    message:
      "Hoje tivemos almoço de domingo. Seu lugar continua reservado na mesa. Todos mandaram um abraço.",
  },
  {
    id: "2",
    title: "Amigos",
    image: require("../../assets/images/amigos.jpg"),
    message:
      "Fomos para a praia e lembramos de você. Todo mundo perguntou quando você volta para contar histórias da missão.",
  },
  {
    id: "3",
    title: "Luna 🐱",
    image: require("../../assets/images/gato.jpg"),
    message:
      "A Luna continua dormindo o dia inteiro. Ela ainda corre para a porta quando escuta barulho.",
  },
];

export default function TerraLinkScreen() {
  const [selected, setSelected] = useState<any>(null);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);

  function addComment() {
    if (!comment.trim()) return;

    setComments([...comments, comment]);
    setComment("");
  }

  return (
    <ImageBackground
      source={require("../../assets/images/fundo.jpg")}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>🌎 TerraLink</Text>

        <Text style={styles.subtitle}>
          Mensagens recebidas da Terra
        </Text>

        <FlatList
          data={memories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => setSelected(item)}
            >
              <Image source={item.image} style={styles.image} />
              <Text style={styles.cardTitle}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />

        <Modal
          visible={selected !== null}
          animationType="slide"
          onRequestClose={() => setSelected(null)}
        >
          {selected && (
            <View style={styles.modal}>
              <Image
                source={selected.image}
                style={styles.modalImage}
              />

              <Text style={styles.modalTitle}>
                {selected.title}
              </Text>

              <Text style={styles.message}>
                {selected.message}
              </Text>

              <Text style={styles.commentsTitle}>
                Diário da Missão
              </Text>

              <FlatList
                data={comments}
                renderItem={({ item }) => (
                  <View style={styles.commentBubble}>
                    <Text style={styles.commentText}>
                      {item}
                    </Text>
                  </View>
                )}
              />

              <TextInput
                placeholder="Escreva uma lembrança..."
                placeholderTextColor="#94A3B8"
                style={styles.input}
                value={comment}
                onChangeText={setComment}
              />

              <TouchableOpacity
                style={styles.sendButton}
                onPress={addComment}
              >
                <Text style={styles.sendText}>
                  Salvar comentário
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setSelected(null)}
              >
                <Text style={styles.closeText}>
                  Fechar
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </Modal>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(3,6,23,0.55)",
    padding: 20,
    paddingTop: 70,
  },

  title: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center",
  },

  subtitle: {
    color: "#C084FC",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "rgba(15,23,42,0.8)",
    borderRadius: 20,
    padding: 12,
    marginBottom: 15,
  },

  image: {
    width: "100%",
    height: 180,
    borderRadius: 15,
  },

  cardTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 10,
  },

  modal: {
    flex: 1,
    backgroundColor: "#050816",
    padding: 20,
    paddingTop: 60,
  },

  modalImage: {
    width: "100%",
    height: 260,
    borderRadius: 20,
  },

  modalTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "900",
    marginTop: 15,
  },

  message: {
    color: "#CBD5E1",
    marginTop: 10,
    lineHeight: 24,
  },

  commentsTitle: {
    color: "#C084FC",
    marginTop: 20,
    fontWeight: "700",
  },

  commentBubble: {
    backgroundColor: "#111827",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },

  commentText: {
    color: "#fff",
  },

  input: {
    backgroundColor: "#111827",
    color: "#fff",
    padding: 12,
    borderRadius: 12,
    marginTop: 15,
  },

  sendButton: {
    backgroundColor: "#A855F7",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
  },

  sendText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },

  closeButton: {
    backgroundColor: "#1E293B",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
  },

  closeText: {
    color: "#fff",
    textAlign: "center",
  },
});