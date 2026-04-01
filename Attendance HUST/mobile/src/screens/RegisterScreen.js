import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../services/firebase";
import { api } from "../services/api";
import { styles } from "../styles";

export default function RegisterScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [studentId, setStudentId] = useState("");
  const [department, setDepartment] = useState("");
  const [lecturerInviteCode, setLecturerInviteCode] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async () => {
    try {
      setError("");
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(credential.user, { displayName: fullName });
      const token = await credential.user.getIdToken();
      await api.syncProfile(token, { fullName, role, studentId, department, lecturerInviteCode });
      navigation.replace(role === "lecturer" ? "LecturerHome" : "StudentHome", { token });
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholder="Full name" />
      <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" autoCapitalize="none" />
      <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />
      <TextInput style={styles.input} value={role} onChangeText={setRole} placeholder="Role (student or lecturer)" />
      <TextInput style={styles.input} value={studentId} onChangeText={setStudentId} placeholder="Student ID (optional)" />
      <TextInput style={styles.input} value={department} onChangeText={setDepartment} placeholder="Department (optional)" />
      {role === "lecturer" ? (
        <TextInput
          style={styles.input}
          value={lecturerInviteCode}
          onChangeText={setLecturerInviteCode}
          placeholder="Lecturer invite code"
        />
      ) : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Create account</Text>
      </Pressable>
    </View>
  );
}
