import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<{ id: string; text: string }[]>([]); // new state/variable for tasks
  const [editVisible, setEditVisible] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
  loadTasks();
}, []);

const loadTasks = async () => {
  const saved = await AsyncStorage.getItem('tasks');
  if(saved) setTasks(JSON.parse(saved));
};

const saveTasks = async (newTasks: {id: string, text: string}[]) => {
  await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
  setTasks(newTasks);
};
  // Function to add a new task to the list
  const addTask = () => {
    if (task.trim() === "") return;
    saveTasks([...tasks, { id: Date.now().toString(), text: task }]);
    setTask("");
  };
  const deleteTask = (id: string) => {
    saveTasks(tasks.filter((t) => t.id !== id));
  };

  const openEdit = (item: { id: string; text: string }) => {
    setEditId(item.id); // kaunsi task — id save karo
    setEditText(item.text); // us task ka text — save karo
    setEditVisible(true); // popup kholo!
  };
  const saveEdit = () => {
    const newTasks = tasks.map((t) =>
      t.id === editId ? { ...t, text: editText } : t,
    );
    saveTasks(newTasks);
    setEditVisible(false);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📝 Task Manager</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter a new task..."
          value={task}
          onChangeText={(text) => setTask(text)}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.taskText}>{item.text}</Text>
            <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => openEdit(item)}
              >
                <Text style={styles.btnText}>✏️ Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteTask(item.id)}
              >
                <Text style={styles.btnText}>🗑️ Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      {editVisible && (
        <View style={styles.modal}>
          <View style={styles.modalBox}>
            <Text>Task Edit Karo</Text>
            <TextInput
              value={editText}
              onChangeText={(text) => setEditText(text)}
              style={styles.modalInput}
            />
            <TouchableOpacity
              style={styles.saveButton} // 👈 add karo
              onPress={saveEdit}
            >
              <Text style={styles.btnText}>💾 Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelButton} // 👈 add karo
              onPress={() => setEditVisible(false)}
            >
              <Text style={styles.btnText}>❌ Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
    paddingTop: 50,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A56A0",
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: "white",
    borderRadius: 10,
    paddingHorizontal: 15,
    borderWidth: 2,
    borderColor: "#1A56A0",
    fontSize: 16,
  },
  addButton: {
    backgroundColor: "#1A56A0",
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: "center",
  },
  addButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#1A56A0",
  },
  taskText: {
    fontSize: 16,
    color: "#333",
  },
  modal: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 15,
    width: "85%",
    gap: 10,
  },
  modalInput: {
    borderWidth: 2,
    borderColor: "#1A56A0",
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
  },
  editButton: {
    backgroundColor: "#4CAF50",
    padding: 8,
    borderRadius: 8,
    flex: 1,
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "#FF6B6B",
    padding: 8,
    borderRadius: 8,
    flex: 1,
    alignItems: "center",
  },
  saveButton: {
    backgroundColor: "#1A56A0",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#FF6B6B",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});
