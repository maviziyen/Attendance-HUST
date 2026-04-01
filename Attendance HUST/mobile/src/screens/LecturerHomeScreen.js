import React, { useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView } from "react-native";
import { api } from "../services/api";
import { styles } from "../styles";

export default function LecturerHomeScreen({ route }) {
  const token = route.params?.token;
  const [className, setClassName] = useState("Mobile Systems");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [radiusMeters, setRadiusMeters] = useState("80");
  const [startsAt, setStartsAt] = useState(new Date().toISOString());
  const [endsAt, setEndsAt] = useState(new Date(Date.now() + 30 * 60 * 1000).toISOString());
  const [sessionCode, setSessionCode] = useState("");
  const [requiredWifiSsid, setRequiredWifiSsid] = useState("");
  const [sessionIdLookup, setSessionIdLookup] = useState("");
  const [report, setReport] = useState(null);
  const [qrPayload, setQrPayload] = useState("");
  const [error, setError] = useState("");

  const createSession = async () => {
    try {
      setError("");
      const result = await api.createSession(token, {
        className,
        latitude: Number(latitude),
        longitude: Number(longitude),
        radiusMeters: Number(radiusMeters),
        startsAt,
        endsAt,
        sessionCode,
        requiredWifiSsid
      });
      setReport({ created: result.session });
      setQrPayload(result.qrPayload || "");
    } catch (e) {
      setError(e.message);
    }
  };

  const loadAttendance = async () => {
    try {
      setError("");
      const result = await api.getSessionAttendance(token, sessionIdLookup);
      setReport(result);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Attendance Session</Text>
      <TextInput style={styles.input} value={className} onChangeText={setClassName} placeholder="Class name" />
      <TextInput style={styles.input} value={latitude} onChangeText={setLatitude} placeholder="Latitude" keyboardType="numeric" />
      <TextInput style={styles.input} value={longitude} onChangeText={setLongitude} placeholder="Longitude" keyboardType="numeric" />
      <TextInput style={styles.input} value={radiusMeters} onChangeText={setRadiusMeters} placeholder="Radius meters" keyboardType="numeric" />
      <TextInput style={styles.input} value={startsAt} onChangeText={setStartsAt} placeholder="ISO start time" />
      <TextInput style={styles.input} value={endsAt} onChangeText={setEndsAt} placeholder="ISO end time" />
      <TextInput style={styles.input} value={sessionCode} onChangeText={setSessionCode} placeholder="Session code (optional)" />
      <TextInput style={styles.input} value={requiredWifiSsid} onChangeText={setRequiredWifiSsid} placeholder="Required Wi-Fi SSID (optional)" />
      <Pressable style={styles.button} onPress={createSession}>
        <Text style={styles.buttonText}>Create Session</Text>
      </Pressable>

      <Text style={styles.title}>Session Attendance</Text>
      <TextInput style={styles.input} value={sessionIdLookup} onChangeText={setSessionIdLookup} placeholder="Session ID" />
      <Pressable style={styles.button} onPress={loadAttendance}>
        <Text style={styles.buttonText}>Load Attendance</Text>
      </Pressable>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {report?.created ? <Text style={styles.success}>Created session ID: {report.created._id}</Text> : null}
      {qrPayload ? <Text selectable>QR payload: {qrPayload}</Text> : null}
      {report?.records ? <Text>Total present: {report.records.length}</Text> : null}
    </ScrollView>
  );
}
