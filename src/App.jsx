import { useState, useEffect } from "react";

const API_BASE = "http://127.0.0.1:8000/api";

const mockSensor = {
  soilMoisture: 62,
  soilTemperature: 28.4,
  soilPH: 6.2,
  airTemperature: 31.5,
  humidity: 78,
  leafWetness: 45,
};

const COLORS = {
  primary: "#2D6A4F",
  primaryLight: "#52B788",
  primaryDark: "#1B4332",
  accent: "#D4A017",
  accentLight: "#F4C842",
  earth: "#8B5E3C",
  earthLight: "#C49A6C",
  bg: "#0F1F15",
  bgCard: "#162518",
  bgCardHover: "#1E3522",
  bgSurface: "#1A2E1D",
  text: "#E8F5E9",
  textMuted: "#81C784",
  textDim: "#4CAF50",
  border: "#2D4A31",
  low: "#52B788",
  medium: "#D4A017",
  high: "#E53935",
  offline: "#555",
};

const styles = {
  app: {
    minHeight: "100vh",
    background: COLORS.bg,
    color: COLORS.text,
    fontFamily: "'Georgia', 'Times New Roman', serif",
    display: "flex",
  },
  sidebar: {
    width: "260px",
    background: COLORS.bgCard,
    borderRight: `1px solid ${COLORS.border}`,
    display: "flex",
    flexDirection: "column",
    position: "fixed",
    height: "100vh",
    zIndex: 100,
  },
  sidebarLogo: {
    padding: "28px 24px 20px",
    borderBottom: `1px solid ${COLORS.border}`,
  },
  logoMark: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "4px",
  },
  logoIcon: {
    width: "36px",
    height: "36px",
    background: `linear-gradient(135deg, ${COLORS.primaryLight}, ${COLORS.accent})`,
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
  },
  logoText: {
    fontSize: "20px",
    fontWeight: "bold",
    color: COLORS.text,
  },
  logoSub: {
    fontSize: "11px",
    color: COLORS.textMuted,
    letterSpacing: "2px",
    textTransform: "uppercase",
    paddingLeft: "46px",
  },
  navSection: {
    padding: "20px 12px",
    flex: 1,
  },
  navLabel: {
    fontSize: "10px",
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: COLORS.textDim,
    padding: "0 12px 8px",
  },
  navItem: (active) => ({
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 14px",
    borderRadius: "10px",
    marginBottom: "4px",
    cursor: "pointer",
    background: active ? `linear-gradient(90deg, ${COLORS.primaryDark}, ${COLORS.bgCardHover})` : "transparent",
    borderLeft: active ? `3px solid ${COLORS.primaryLight}` : "3px solid transparent",
    color: active ? COLORS.text : COLORS.textMuted,
    fontSize: "14px",
  }),
  nodeList: {
    padding: "12px",
    borderTop: `1px solid ${COLORS.border}`,
  },
  nodeItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px 12px",
    borderRadius: "8px",
    marginBottom: "4px",
    background: COLORS.bgSurface,
    cursor: "pointer",
  },
  nodeDot: (status) => ({
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: status === "online" ? COLORS.primaryLight : COLORS.offline,
    boxShadow: status === "online" ? `0 0 8px ${COLORS.primaryLight}` : "none",
  }),
  main: {
    marginLeft: "260px",
    flex: 1,
    padding: "32px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "32px",
  },
  greeting: {
    fontSize: "13px",
    color: COLORS.textMuted,
    marginBottom: "4px",
  },
  pageTitle: {
    fontSize: "26px",
    fontWeight: "bold",
    color: COLORS.text,
  },
  badge: (color) => ({
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
    background: color + "22",
    color: color,
    border: `1px solid ${color}44`,
    letterSpacing: "1px",
    textTransform: "uppercase",
  }),
  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "20px",
  },
  grid3b: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "20px",
    marginBottom: "20px",
  },
  card: {
    background: COLORS.bgCard,
    border: `1px solid ${COLORS.border}`,
    borderRadius: "16px",
    padding: "24px",
    overflow: "hidden",
  },
  cardTitle: {
    fontSize: "11px",
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: COLORS.textDim,
    marginBottom: "16px",
  },
  sensorCard: (color) => ({
    background: COLORS.bgCard,
    border: `1px solid ${color}33`,
    borderRadius: "14px",
    padding: "20px",
    position: "relative",
  }),
  sensorValue: {
    fontSize: "32px",
    fontWeight: "bold",
    color: COLORS.text,
    lineHeight: 1,
    marginBottom: "4px",
  },
  sensorLabel: {
    fontSize: "12px",
    color: COLORS.textMuted,
    marginTop: "8px",
  },
  progressBar: {
    height: "6px",
    background: COLORS.border,
    borderRadius: "3px",
    marginTop: "12px",
    overflow: "hidden",
  },
  progressFill: (pct, color) => ({
    height: "100%",
    width: `${Math.min(pct, 100)}%`,
    background: `linear-gradient(90deg, ${color}, ${color}88)`,
    borderRadius: "3px",
    transition: "width 1s ease",
  }),
  riskScore: (color) => ({
    fontSize: "72px",
    fontWeight: "bold",
    color: color,
    lineHeight: 1,
    textAlign: "center",
    textShadow: `0 0 40px ${color}44`,
  }),
  riskLabel: (color) => ({
    fontSize: "16px",
    fontWeight: "bold",
    color: color,
    letterSpacing: "3px",
    textTransform: "uppercase",
    textAlign: "center",
    marginTop: "4px",
  }),
  statRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 0",
    borderBottom: `1px solid ${COLORS.border}`,
  },
  statLabel: { fontSize: "13px", color: COLORS.textMuted },
  statValue: { fontSize: "14px", fontWeight: "bold", color: COLORS.text },
  alertItem: (type) => ({
    display: "flex",
    gap: "12px",
    padding: "14px",
    borderRadius: "10px",
    background: COLORS.bgSurface,
    marginBottom: "10px",
    borderLeft: `3px solid ${type === "warning" ? COLORS.medium : type === "success" ? COLORS.low : COLORS.primaryLight}`,
  }),
  accentButton: {
    background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryLight})`,
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "bold",
  },
  input: {
    background: COLORS.bgSurface,
    border: `1px solid ${COLORS.border}`,
    borderRadius: "8px",
    color: COLORS.text,
    padding: "8px 12px",
    fontSize: "13px",
    marginRight: "8px",
    width: "160px",
  },
};

const getRiskColor = (score) => {
  if (score < 30) return COLORS.low;
  if (score < 70) return COLORS.medium;
  return COLORS.high;
};

const getRiskLevel = (score) => {
  if (score < 30) return "low";
  if (score < 70) return "medium";
  return "high";
};

const SensorCard = ({ icon, label, value, unit, pct, color }) => (
  <div style={styles.sensorCard(color)}>
    <div style={{ position: "absolute", top: "16px", right: "16px", fontSize: "22px", opacity: 0.6 }}>{icon}</div>
    <div style={styles.sensorValue}>
      {value}<span style={{ fontSize: "16px", marginLeft: "4px", color: COLORS.textMuted }}>{unit}</span>
    </div>
    <div style={styles.sensorLabel}>{label}</div>
    <div style={styles.progressBar}>
      <div style={styles.progressFill(pct, color)} />
    </div>
  </div>
);

export default function FarmShieldAI() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [time, setTime] = useState(new Date());
  const [nodes, setNodes] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [forecasts, setForecasts] = useState([]);
  const [newNode, setNewNode] = useState({ name: "", location: "", crop_type: "" });
  const [showAddNode, setShowAddNode] = useState(false);
  const [loading, setLoading] = useState(true);

  const riskScore = 58;
  const riskColor = getRiskColor(riskScore);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [nodesRes, alertsRes, forecastsRes] = await Promise.all([
        fetch(`${API_BASE}/nodes/`),
        fetch(`${API_BASE}/alerts/`),
        fetch(`${API_BASE}/forecasts/`),
      ]);
      setNodes(await nodesRes.json());
      setAlerts(await alertsRes.json());
      setForecasts(await forecastsRes.json());
    } catch (err) {
      console.error("API Error:", err);
    }
    setLoading(false);
  };

  const addNode = async () => {
    if (!newNode.name || !newNode.location) return;
    try {
      await fetch(`${API_BASE}/nodes/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newNode),
      });
      setNewNode({ name: "", location: "", crop_type: "" });
      setShowAddNode(false);
      fetchAll();
    } catch (err) {
      console.error("Add node error:", err);
    }
  };

  const navItems = [
    { id: "dashboard", icon: "🌾", label: "Dashboard" },
    { id: "sensors", icon: "📡", label: "Sensor Readings" },
    { id: "disease", icon: "🦠", label: "Disease Risk" },
    { id: "irrigation", icon: "💧", label: "Irrigation" },
    { id: "forecast", icon: "📊", label: "Yield Forecast" },
    { id: "alerts", icon: "🔔", label: "Alerts & SMS" },
  ];

  return (
    <div style={styles.app}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarLogo}>
          <div style={styles.logoMark}>
            <div style={styles.logoIcon}>🛡️</div>
            <span style={styles.logoText}>FarmShield</span>
          </div>
          <div style={styles.logoSub}>AI Precision Farming</div>
        </div>
        <div style={styles.navSection}>
          <div style={styles.navLabel}>Main Menu</div>
          {navItems.map(item => (
            <div key={item.id} style={styles.navItem(activeNav === item.id)} onClick={() => setActiveNav(item.id)}>
              <span>{item.icon}</span><span>{item.label}</span>
            </div>
          ))}
        </div>
        <div style={styles.nodeList}>
          <div style={styles.navLabel}>Farm Nodes ({nodes.length})</div>
          {nodes.length === 0 && (
            <div style={{ fontSize: "12px", color: COLORS.textDim, padding: "8px 12px" }}>No nodes yet</div>
          )}
          {nodes.map(node => (
            <div key={node.id} style={styles.nodeItem}>
              <div style={styles.nodeDot(node.status)} />
              <div>
                <div style={{ fontSize: "12px", color: COLORS.text }}>{node.name}</div>
                <div style={{ fontSize: "10px", color: COLORS.textDim }}>{node.location}</div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main */}
      <main style={styles.main}>
        <div style={styles.header}>
          <div>
            <div style={styles.greeting}>
              🌤 {time.toLocaleDateString("en-PH", { weekday: "long", year: "numeric", month: "long", day: "numeric" })} — {time.toLocaleTimeString("en-PH")}
            </div>
            <div style={styles.pageTitle}>Farm Overview Dashboard</div>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <span style={styles.badge(COLORS.primaryLight)}>● Live</span>
            <button style={styles.accentButton} onClick={() => setShowAddNode(!showAddNode)}>+ Add Node</button>
          </div>
        </div>

        {/* Add Node Form */}
        {showAddNode && (
          <div style={{ ...styles.card, marginBottom: "20px", display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ color: COLORS.textMuted, fontSize: "13px" }}>New Node:</span>
            <input style={styles.input} placeholder="Node name" value={newNode.name} onChange={e => setNewNode({ ...newNode, name: e.target.value })} />
            <input style={styles.input} placeholder="Location" value={newNode.location} onChange={e => setNewNode({ ...newNode, location: e.target.value })} />
            <input style={styles.input} placeholder="Crop type" value={newNode.crop_type} onChange={e => setNewNode({ ...newNode, crop_type: e.target.value })} />
            <button style={styles.accentButton} onClick={addNode}>Save</button>
            <button style={{ ...styles.accentButton, background: COLORS.bgSurface }} onClick={() => setShowAddNode(false)}>Cancel</button>
          </div>
        )}

        {loading && (
          <div style={{ textAlign: "center", color: COLORS.textMuted, padding: "20px" }}>Loading data from API...</div>
        )}

        {/* Sensor Grid */}
        <div style={styles.grid3}>
          <SensorCard icon="💧" label="Soil Moisture" value={mockSensor.soilMoisture} unit="%" pct={mockSensor.soilMoisture} color={COLORS.primaryLight} />
          <SensorCard icon="🌡️" label="Soil Temp" value={mockSensor.soilTemperature} unit="°C" pct={(mockSensor.soilTemperature / 50) * 100} color={COLORS.accentLight} />
          <SensorCard icon="⚗️" label="Soil pH" value={mockSensor.soilPH} unit="pH" pct={(mockSensor.soilPH / 14) * 100} color={COLORS.earthLight} />
          <SensorCard icon="🌬️" label="Air Temp" value={mockSensor.airTemperature} unit="°C" pct={(mockSensor.airTemperature / 50) * 100} color="#FF8A65" />
          <SensorCard icon="🌫️" label="Humidity" value={mockSensor.humidity} unit="%" pct={mockSensor.humidity} color="#64B5F6" />
          <SensorCard icon="🍃" label="Leaf Wetness" value={mockSensor.leafWetness} unit="%" pct={mockSensor.leafWetness} color="#AED581" />
        </div>

        {/* Middle Row */}
        <div style={styles.grid3b}>
          {/* Disease Risk */}
          <div style={styles.card}>
            <div style={styles.cardTitle}>🦠 Disease Risk</div>
            <div style={styles.riskScore(riskColor)}>{riskScore}</div>
            <div style={styles.riskLabel(riskColor)}>{getRiskLevel(riskScore)} risk</div>
            <div style={{ marginTop: "12px", fontSize: "13px", color: COLORS.textMuted, lineHeight: 1.6 }}>
              Based on humidity trends and leaf wetness duration.
            </div>
          </div>

          {/* Irrigation */}
          <div style={styles.card}>
            <div style={styles.cardTitle}>💧 Irrigation</div>
            <div style={{ textAlign: "center", fontSize: "48px", marginBottom: "12px" }}>💦</div>
            <div style={{ ...styles.badge(COLORS.accent), display: "block", textAlign: "center", marginBottom: "16px" }}>Irrigation Needed</div>
            <div style={styles.statRow}>
              <span style={styles.statLabel}>💧 Amount</span>
              <span style={styles.statValue}>12 liters/m²</span>
            </div>
            <div style={styles.statRow}>
              <span style={styles.statLabel}>⏰ When</span>
              <span style={styles.statValue}>Tonight 6:00 PM</span>
            </div>
          </div>

          {/* Yield Forecast */}
          <div style={styles.card}>
            <div style={styles.cardTitle}>📊 Yield Forecast</div>
            {forecasts.length === 0 ? (
              <div style={{ textAlign: "center", color: COLORS.textDim, fontSize: "13px", padding: "20px 0" }}>
                No forecasts yet.<br />Add via API.
              </div>
            ) : (
              <>
                <div style={{ fontSize: "32px", fontWeight: "bold", color: COLORS.accentLight, textAlign: "center" }}>
                  {forecasts[0]?.expected_yield} tons/ha
                </div>
                <div style={styles.statRow}>
                  <span style={styles.statLabel}>🌱 Crop</span>
                  <span style={styles.statValue}>{forecasts[0]?.crop}</span>
                </div>
                <div style={styles.statRow}>
                  <span style={styles.statLabel}>🎯 Confidence</span>
                  <span style={{ ...styles.statValue, color: COLORS.primaryLight }}>{forecasts[0]?.confidence}%</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Alerts */}
        <div style={styles.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div style={styles.cardTitle}>🔔 Alerts & Notifications</div>
            <span style={styles.badge(COLORS.accent)}>{alerts.length} Total</span>
          </div>
          {alerts.length === 0 ? (
            <div style={{ color: COLORS.textDim, fontSize: "13px", padding: "12px 0" }}>No alerts yet. Add via API.</div>
          ) : (
            alerts.slice(0, 5).map(alert => (
              <div key={alert.id} style={styles.alertItem(alert.type)}>
                <span style={{ fontSize: "20px" }}>
                  {alert.type === "warning" ? "⚠️" : alert.type === "success" ? "✅" : "ℹ️"}
                </span>
                <div>
                  <div style={{ fontSize: "13px", color: COLORS.text, marginBottom: "4px" }}>{alert.message}</div>
                  <div style={{ fontSize: "11px", color: COLORS.textDim }}>{new Date(alert.created).toLocaleString()}</div>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: "24px", color: COLORS.textDim, fontSize: "12px" }}>
          FarmShield AI • Connected to Django REST API • Made for Filipino Farmers 🇵🇭
        </div>
      </main>
    </div>
  );
}
