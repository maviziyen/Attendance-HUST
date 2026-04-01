import React, { useEffect, useState } from "react";
import { View, Text, Pressable, TextInput, ScrollView } from "react-native";
import { api } from "../services/api";
import { getSecureLocationPayload } from "../utils/location";
import { registerForPushToken } from "../utils/notifications";
import { styles } from "../styles";

export default function StudentHomeScreen({ route }) {
  const token = route.params?.token;
  const [sessions, setSessions] = useState([]);
  const [sessionCode, setSessionCode] = useState("");
  const [qrToken, setQrToken] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadSessions = async () => {
    try {
      setError("");
      const result = await api.getActiveSessions(token);
      setSessions(result.sessions);
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    loadSessions();
    registerForPushToken()
      .then((tokenValue) => {
        if (tokenValue) {
          return api.registerPushToken(token, tokenValue);
        }
        return null;
      })
      .catch(() => null);
  }, []);

  const mark = async (sessionId) => {
    try {
      setError("");
      setMessage("");
      const secureLocation = await getSecureLocationPayload();
      const result = await api.markAttendance(token, {
        sessionId,
        ...secureLocation,
        sessionCode,
        qrToken
      });
      setMessage(
        `Attendance marked via ${result.checkMethod.toUpperCase()}. Distance ${result.distanceMeters}m. Risk ${result.riskScore}`
      );
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Active Sessions</Text>
      <TextInput style={styles.input} value={sessionCode} onChangeText={setSessionCode} placeholder="Session code (if required)" />
      <TextInput style={styles.input} value={qrToken} onChangeText={setQrToken} placeholder="QR token fallback (optional)" />
      <Pressable style={styles.button} onPress={loadSessions}>
        <Text style={styles.buttonText}>Refresh</Text>
      </Pressable>
      {message ? <Text style={styles.success}>{message}</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {sessions.map((session) => (
        <View key={session._id} style={styles.card}>
          <Text>{session.className}</Text>
          <Text>Radius: {session.radiusMeters}m</Text>
          <Text>Ends: {new Date(session.endsAt).toLocaleString()}</Text>
          <Pressable style={styles.button} onPress={() => mark(session._id)}>
            <Text style={styles.buttonText}>Mark Attendance</Text>
          </Pressable>
        </View>
      ))}
    </ScrollView>
  );
}
