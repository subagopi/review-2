// src/screens/RegisterScreen.js
import { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  StyleSheet,
} from "react-native";
import { AuthContext } from "../context/AuthContext";
import { COLORS } from "../utils/constants";

const RegisterScreen = ({ navigation }) => {
  const { register, loading } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (key, value) => setFormData({ ...formData, [key]: value });

  const handleRegister = async () => {
    const { name, email, phone, city, password, confirmPassword } = formData;

    // Simple validation
    if (!name || !email || !phone || !city || !password || !confirmPassword) {
      Alert.alert("Error", "All fields are required");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    const userData = { name, email, phone, password, address: { city }, role: "user" };
    const res = await register(userData);

    if (res.success) {
      Alert.alert("Success", "Account created!", [
        { text: "OK", onPress: () => navigation.replace("Login") },
      ]);
    } else {
      Alert.alert("Error", res.message);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1, backgroundColor: COLORS.light }}
    >
      <ScrollView contentContainerStyle={{ padding: 20, flexGrow: 1 }}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join our caretaker service</Text>

        {["name", "email", "phone", "city", "password", "confirmPassword"].map((key) => (
          <View key={key} style={styles.inputContainer}>
            <TextInput
              placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
              value={formData[key]}
              onChangeText={(val) => handleChange(key, val)}
              secureTextEntry={key.includes("password")}
              keyboardType={key === "email" ? "email-address" : "default"}
              autoCapitalize={key === "email" ? "none" : "words"}
              style={styles.input}
              editable={!loading}
            />
          </View>
        ))}

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign Up</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Login")} disabled={loading}>
          <Text style={styles.link}>
            Already have an account? <Text style={{ fontWeight: "bold" }}>Login</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: "bold", color: COLORS.primary, marginBottom: 5 },
  subtitle: { fontSize: 15, color: COLORS.gray, marginBottom: 20 },
  inputContainer: { marginBottom: 14 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#f9f9f9",
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  link: { textAlign: "center", marginTop: 15, color: COLORS.gray },
});

export default RegisterScreen;
