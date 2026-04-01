const { calculateDistanceMeters } = require("../utils/haversine");

const evaluateSpoofRisk = ({ env, location, deviceMeta, capturedAt, previousAttendance }) => {
  const reasons = [];
  let riskScore = 0;

  if (deviceMeta.mockLocation) {
    reasons.push("mock_location_flag");
    riskScore += 100;
  }

  if (deviceMeta.isEmulator) {
    reasons.push("emulator_detected");
    riskScore += 40;
  }

  if (deviceMeta.isDeveloperMode) {
    reasons.push("developer_mode_enabled");
    riskScore += 20;
  }

  if (!deviceMeta.integrityToken) {
    reasons.push("missing_integrity_token");
    riskScore += 20;
  }

  if (location.accuracyMeters && location.accuracyMeters > env.maxGpsAccuracyMeters) {
    reasons.push("low_gps_accuracy");
    riskScore += Math.min(30, Math.floor(location.accuracyMeters / 10));
  }

  const captureTime = new Date(capturedAt).getTime();
  const ageSeconds = Math.floor((Date.now() - captureTime) / 1000);
  if (ageSeconds > env.maxLocationAgeSeconds) {
    reasons.push("stale_location_sample");
    riskScore += 40;
  }
  if (ageSeconds < -5) {
    reasons.push("future_timestamp");
    riskScore += 25;
  }

  if (previousAttendance) {
    const previousTime = new Date(previousAttendance.timestamp).getTime();
    const deltaSeconds = Math.floor((captureTime - previousTime) / 1000);
    if (deltaSeconds > 0 && deltaSeconds <= env.minTravelIntervalSeconds) {
      const travelDistance = calculateDistanceMeters(
        {
          latitude: previousAttendance.location.latitude,
          longitude: previousAttendance.location.longitude
        },
        { latitude: location.latitude, longitude: location.longitude }
      );

      const speedMps = travelDistance / deltaSeconds;
      if (speedMps > env.maxTravelSpeedMps) {
        reasons.push("impossible_travel_speed");
        riskScore += 80;
      }
    }
  }

  return { riskScore, reasons };
};

module.exports = { evaluateSpoofRisk };
