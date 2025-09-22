// App.js
import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";

const STORAGE_KEY = "@my_tasks";

export default function App() {
  const [tasks, setTasks] = useState([]); // { id, title, description, completed }
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  // load tasks on mount
  useEffect(() => {
    loadTasks();
  }, []);

  // persist tasks whenever tasks array changes
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  async function loadTasks() {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json) {
        setTasks(JSON.parse(json));
      }
    } catch (e) {
      console.warn("Failed to load tasks", e);
    }
  }

  async function saveTasks(items) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn("Failed to save tasks", e);
    }
  }

  function openAddModal() {
    setNewTitle("");
    setNewDesc("");
    setModalVisible(true);
  }

  function closeModal() {
    setModalVisible(false);
  }

  function addTask() {
    if (!newTitle.trim()) {
      Alert.alert("Validation", "Please enter a title for the task.");
      return;
    }

    const task = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      description: newDesc.trim(),
      completed: false,
    };

    setTasks((prev) => [task, ...prev]);
    setModalVisible(false);
  }

  function toggleComplete(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function confirmDelete(id) {
    Alert.alert("Delete task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteTask(id) },
    ]);
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function renderItem({ item }) {
    return (
      <View
        style={[
          styles.task,
          item.completed ? styles.taskCompleted : styles.taskActive,
        ]}
      >
        <TouchableOpacity
          onPress={() => toggleComplete(item.id)}
          style={styles.checkWrap}
          accessibilityLabel="Toggle complete"
        >
          {item.completed ? (
            <MaterialIcons name="check-box" size={24} color="#16a34a" />
          ) : (
            <MaterialIcons name="check-box-outline-blank" size={24} color="#94a3b8" />
          )}
        </TouchableOpacity>

        <View style={styles.taskContent}>
          <Text
            style={[
              styles.taskTitle,
              item.completed && styles.taskTitleCompleted,
            ]}
          >
            {item.title}
          </Text>
          {item.description ? (
            <Text
              style={[
                styles.taskDesc,
                item.completed && styles.taskDescCompleted,
              ]}
            >
              {item.description}
            </Text>
          ) : null}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            onPress={() => toggleComplete(item.id)}
            style={styles.iconBtn}
            accessibilityLabel="Toggle complete"
          >
            <MaterialIcons
              name={item.completed ? "undo" : "check"}
              size={20}
              color="#0f172a"
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => confirmDelete(item.id)}
            style={styles.iconBtn}
            accessibilityLabel="Delete task"
          >
            <MaterialIcons name="delete" size={20} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>To-Do</Text>
        <Text style={styles.subtitle}>Simple, clean and persistent</Text>
      </View>

      <View style={styles.listWrap}>
        {tasks.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No tasks yet — tap + to add one</Text>
          </View>
        ) : (
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 40 }}
          />
        )}
      </View>

      {/* Add button */}
      <TouchableOpacity style={styles.addBtn} onPress={openAddModal}>
        <MaterialIcons name="add" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Add Task Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={closeModal}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Add Task</Text>

            <TextInput
              placeholder="Title"
              value={newTitle}
              onChangeText={setNewTitle}
              style={styles.input}
              returnKeyType="done"
            />
            <TextInput
              placeholder="Description (optional)"
              value={newDesc}
              onChangeText={setNewDesc}
              style={[styles.input, styles.inputMulti]}
              multiline
              numberOfLines={3}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity onPress={closeModal} style={styles.modalBtn}>
                <Text style={styles.modalBtnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={addTask} style={[styles.modalBtn, styles.modalBtnPrimary]}>
                <Text style={[styles.modalBtnText, styles.modalBtnPrimaryText]}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8 },
  title: { fontSize: 34, fontWeight: "800", color: "#0f172a" },
  subtitle: { fontSize: 14, color: "#64748b", marginTop: 2 },

  listWrap: { flex: 1, paddingHorizontal: 12, marginTop: 8 },

  empty: { marginTop: 80, alignItems: "center" },
  emptyText: { color: "#94a3b8", fontSize: 16 },

  task: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  taskActive: { borderWidth: 1, borderColor: "#e6eef8" },
  taskCompleted: { borderWidth: 1, borderColor: "#d1fae5", backgroundColor: "#ecfdf5" },

  checkWrap: { paddingRight: 8 },
  taskContent: { flex: 1 },
  taskTitle: { fontSize: 16, fontWeight: "600", color: "#0f172a" },
  taskTitleCompleted: { textDecorationLine: "line-through", color: "#065f46" },
  taskDesc: { fontSize: 12, color: "#64748b", marginTop: 4 },
  taskDescCompleted: { color: "#065f46" },

  actions: { flexDirection: "row", alignItems: "center" },
  iconBtn: { paddingHorizontal: 8, paddingVertical: 4 },

  addBtn: {
    position: "absolute",
    right: 20,
    bottom: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#0ea5a4",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0ea5a4",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },

  /* Modal */
  modalOverlay: { flex: 1, justifyContent: "flex-end" },
  modal: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 8,
  },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#e6eef8",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 8,
    fontSize: 14,
    backgroundColor: "#fbfdff",
  },
  inputMulti: { minHeight: 80, textAlignVertical: "top" },
  modalActions: { marginTop: 12, flexDirection: "row", justifyContent: "flex-end", gap: 8 },
  modalBtn: { paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8 },
  modalBtnText: { color: "#0f172a", fontWeight: "600" },
  modalBtnPrimary: { backgroundColor: "#0ea5a4" },
  modalBtnPrimaryText: { color: "#fff" },
});
