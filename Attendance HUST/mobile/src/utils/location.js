import * as Location from "expo-location";
import * as Network from "expo-network";

export const getSecureLocationPayload = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") {
    throw new Error("Location permission denied");
  }

  const current = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Highest
  });

  const networkState = await Network.getNetworkStateAsync();
  const wifiSsid = networkState.type === Network.NetworkStateType.WIFI ? "WIFI_CONNECTED" : "";

  return {
    location: {
      latitude: current.coords.latitude,
      longitude: current.coords.longitude,
      accuracyMeters: current.coords.accuracy ?? null
    },
    // Android reports mocked locations with this flag in many cases.
    deviceMeta: {
      platform: "mobile",
      mockLocation: Boolean(current.mocked),
      wifiSsid,
      integrityToken: ""
    },
    capturedAt: new Date().toISOString()
  };
};
