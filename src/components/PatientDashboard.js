import React, { useState, useEffect, useRef } from "react";
import "../style.css";
import {
  Heart,
  AlertCircle,
  Calendar,
  Clock,
  FileText,
  Camera,
  Mic,
  MessageCircle,
  LogOut,
  CheckCircle,
  XCircle,
  Stethoscope,
  Pill,
} from "lucide-react";
import { ui } from "../constants/ui";
import { API } from "../api/mockApi";
import LiveChat from "./LiveChat";
import CheckInModal from "./CheckInModal";
import OptionsMenu from "./OptionsMenu";
import TopNav from "../components/TopNav";

const PatientDashboard = ({ user, onLogout }) => {
  const [symptoms, setSymptoms] = useState([]);
  const [checkIns, setCheckIns] = useState([]);
  const [summary, setSummary] = useState(null);
  const [highRiskAlerts, setHighRiskAlerts] = useState([]);
  const [alertsLoading, setAlertsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [tab, setTab] = useState("symptoms");

  // States for multiple separate expandable alert containers
  const [expandedAlerts, setExpandedAlerts] = useState(new Set());
  const [dismissedAlerts, setDismissedAlerts] = useState(new Set());

  const [form, setForm] = useState({
    description: "",
    severity: 5,
    type: "manual",
    date: new Date().toISOString().split("T")[0],
    time: new Date().toTimeString().slice(0, 5),
  });

  const [photoPreview, setPhotoPreview] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const mediaRecorderRef = useRef(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const s = API.symptoms.filter((x) => x.patientId === user.id);
    const c = API.checkIns.filter((x) => x.patientId === user.id);
    const sum = await API.getSummary(user.id);

    setSymptoms(s);
    setCheckIns(c);
    setSummary(sum);

    try {
      setAlertsLoading(true);
      const alerts = await API.getHighRiskAlerts(user.id);
      setHighRiskAlerts(alerts);
      setExpandedAlerts(new Set());
      setDismissedAlerts(new Set());
    } catch (err) {
      console.error("Failed to load high-risk alerts:", err);
    } finally {
      setAlertsLoading(false);
    }
  };

  const toggleExpand = (alertId) => {
    setExpandedAlerts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(alertId)) newSet.delete(alertId);
      else newSet.add(alertId);
      return newSet;
    });
  };

  const dismissAlert = (alertId) => {
    setDismissedAlerts((prev) => new Set(prev).add(alertId));
  };

  const submitSymptom = async () => {
    const savedSymptom = await API.addSymptom({ ...form, patientId: user.id });
    setSymptoms((prev) => [...prev, savedSymptom]);
    setForm({
      description: "",
      severity: 5,
      type: "manual",
      date: new Date().toISOString().split("T")[0],
      time: new Date().toTimeString().slice(0, 5),
    });
    setPhotoPreview(null);
    setAudioURL(null);
    setShowForm(false);
    load();
  };

  const doctor = API.users.find((u) => u.id === user.doctorId);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks = [];
      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Microphone error:", err);
      alert("Cannot access microphone. Please allow permission.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const activeAlerts = highRiskAlerts.filter(
    (alert) => !dismissedAlerts.has(alert.id)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav
        title="Patient Portal"
        user={user}
        onLogout={onLogout}
        showChatToggle={true}
        onChatToggle={() => setShowChat(!showChat)}
      />

      {/* ===== SEPARATE CONTAINERS FOR EACH HIGH RISK ALERT ===== */}
      <div className="fixed top-0 left-0 right-0 z-[60] flex flex-col gap-3 p-4 pointer-events-none">
        {activeAlerts.map((alert, index) => {
          const isExpanded = expandedAlerts.has(alert.id);
          return (
            <div
              key={alert.id}
              className={`bg-gradient-to-br from-red-600 via-red-700 to-rose-800 text-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 pointer-events-auto ${
                isExpanded ? "max-h-[440px]" : "max-h-[82px]"
              }`}
              style={{ marginTop: `${index * 8}px` }}
            >
              {/* Header - Click to expand/collapse */}
              <div
                className="px-6 py-4 flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-colors"
                onClick={() => toggleExpand(alert.id)}
              >
                <AlertCircle className="w-7 h-7 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg truncate pr-3">
                      {alert.title}
                    </h3>
                    <span
                      className={`px-4 py-1 text-xs font-bold uppercase tracking-widest rounded-full flex-shrink-0 ${
                        alert.priority === "critical"
                          ? "bg-red-500"
                          : alert.priority === "high"
                          ? "bg-orange-500"
                          : "bg-yellow-500 text-black"
                      }`}
                    >
                      {alert.urgency}
                    </span>
                  </div>
                </div>
                <div
                  className={`transition-transform duration-200 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </div>
              </div>

              {/* Expanded Content - Visible only when expanded */}
              {isExpanded && (
                <div className="px-6 pb-6 border-t border-white/20 pt-2">
                  <p className="text-red-100 text-[17px] leading-relaxed mb-6">
                    {alert.message}
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        dismissAlert(alert.id);
                      }}
                      className="flex-1 bg-white/20 hover:bg-white/30 active:bg-white/40 transition-all py-4 rounded-2xl font-semibold text-base"
                    >
                      Dismiss
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowChat(true);
                        dismissAlert(alert.id);
                      }}
                      className="flex-1 bg-white text-red-700 hover:bg-gray-100 active:bg-gray-200 transition-all py-4 rounded-2xl font-semibold text-base shadow-lg"
                    >
                      Chat with Doctor Now
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Rest of your app - completely unchanged from your original code */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          <div className="lg:col-span-2 space-y-16 lg:space-y-20">
            {user.medicalRecord && (
              <div className="card">
                <div className="patient-section-header">
                  <Stethoscope className="w-8 h-8 text-indigo-600" />
                  <h2>Your Medical Information</h2>
                </div>
                <div className="medical-info-grid">
                  <div className="medical-info-item">
                    <label>Surgery Performed</label>
                    <div className="value">{user.medicalRecord.surgery}</div>
                  </div>
                  <div className="medical-info-item">
                    <label>Surgery Date</label>
                    <div className="value">
                      {user.medicalRecord.surgeryDate}
                    </div>
                  </div>
                  <div className="medical-info-item">
                    <label>Surgeon</label>
                    <div className="value">{user.medicalRecord.surgeon}</div>
                  </div>
                  <div className="medical-info-item">
                    <label>Follow-Up</label>
                    <div className="value">
                      {user.medicalRecord.followUpDate}
                    </div>
                  </div>
                </div>
                <div className="mt-16">
                  <div className="patient-section-header">
                    <Pill className="w-8 h-8 text-purple-600" />
                    <h3>Prescribed Medications</h3>
                  </div>
                  <div className="prescribed-medications-list space-y-6">
                    {user.medicalRecord.medications.map((med, i) => (
                      <div key={i} className="med-item p-6">
                        <div className="med-name text-xl font-semibold">
                          {med.name}
                        </div>
                        <div className="med-dose text-lg">{med.dosage}</div>
                        <div className="med-use text-gray-600">
                          {med.purpose}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {user.medicalRecord.restrictions.length > 0 && (
                  <div className="mt-16">
                    <div className="patient-section-header">
                      <AlertCircle className="w-8 h-8 text-blue-600" />
                      <h3>Activity Restrictions</h3>
                    </div>
                    <div className="restrictions-list space-y-4">
                      {user.medicalRecord.restrictions.map((r, i) => (
                        <div key={i} className="restriction-warning p-5">
                          <AlertCircle className="w-7 h-7 text-blue-600" />
                          <span className="text-lg">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {user.medicalRecord.allergies?.length > 0 && (
                  <div className="mt-16">
                    <div className="patient-section-header important">
                      <AlertCircle className="w-8 h-8 text-red-600" />
                      <h3>IMPORTANT: Known Allergies</h3>
                    </div>
                    <div className="allergies-known p-8">
                      <div className="med-name text-2xl font-bold">
                        Known Allergies
                      </div>
                      <div className="med-dose text-xl mt-3">
                        {user.medicalRecord.allergies.join(" • ")}
                      </div>
                      <div className="med-use text-lg mt-4">
                        Always verify before administering any medication
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Original High Risk Alerts Card (kept as backup) */}
            <div
              className={`card p-6 border-l-4 ${
                highRiskAlerts.length > 0
                  ? "bg-red-50 border-red-600"
                  : "bg-white border-gray-200"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle
                  className={`w-8 h-8 ${
                    highRiskAlerts.length > 0 ? "text-red-600" : "text-gray-600"
                  }`}
                />
                <h2
                  className={`text-2xl font-bold ${
                    highRiskAlerts.length > 0 ? "text-red-800" : "text-gray-800"
                  }`}
                >
                  High Risk Alerts
                </h2>
              </div>
              {alertsLoading ? (
                <p className="text-gray-600 text-lg">Loading alerts...</p>
              ) : highRiskAlerts.length === 0 ? (
                <p className="text-green-700 font-medium text-lg">
                  No active high-risk alerts at this time.
                </p>
              ) : (
                <p className="text-red-700">
                  Check the alerts at the top of the screen.
                </p>
              )}
            </div>

            {summary && (
              <div className="space-y-16">
                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-number">{summary.totalLogs}</div>
                    <div className="stat-label">Logs</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">{summary.avgSeverity}/10</div>
                    <div className="stat-label">Severity</div>
                  </div>
                  <div className="stat-item alerts">
                    <div className="stat-number">{summary.highRisk}</div>
                    <div className="stat-label">Alerts</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">{summary.adherence}%</div>
                    <div className="stat-label">Adherence</div>
                  </div>
                </div>
                {summary.highRisk > 0 && (
                  <div className="high-risk-banner mt-12">
                    <h3 className="text-2xl font-bold text-red-700 mb-4">
                      HIGH RISK ALERT
                    </h3>
                    <p className="text-red-700 text-lg mb-6">
                      {summary.highRisk} high-risk symptoms detected.{" "}
                      <strong>Contact your doctor immediately.</strong>
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-6 mb-16">
              <button
                type="button"
                onClick={() => setTab("symptoms")}
                className={`px-10 py-5 rounded-xl font-semibold text-lg shadow-md transition-all ${
                  tab === "symptoms"
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-white border-2 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Symptoms
              </button>
              <button
                type="button"
                onClick={() => setTab("checkins")}
                className={`px-10 py-5 rounded-xl font-semibold text-lg shadow-md transition-all ${
                  tab === "checkins"
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-white border-2 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Check-Ins
              </button>
            </div>

            {tab === "symptoms" && (
              <div className={`${ui.card} mt-12`}>
                <div className="patient-section-header flex justify-between items-center mb-8">
                  <div className="flex items-center gap-4">
                    <FileText className="w-8 h-8 text-indigo-600" />
                    <h2>Symptom History</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowForm(!showForm)}
                    className="bg-indigo-600 text-white px-6 py-4 rounded-xl font-semibold hover:bg-indigo-700 shadow-md"
                  >
                    {showForm ? "Cancel" : "+ Log Symptom"}
                  </button>
                </div>
                {showForm && (
                  <div className="p-8 border-b bg-gray-50 rounded-2xl mb-10">
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) =>
                          setForm({ ...form, date: e.target.value })
                        }
                        className="px-5 py-4 border rounded-xl text-base focus:ring-indigo-500"
                      />
                      <input
                        type="time"
                        value={form.time}
                        onChange={(e) =>
                          setForm({ ...form, time: e.target.value })
                        }
                        className="px-5 py-4 border rounded-xl text-base focus:ring-indigo-500"
                      />
                    </div>
                    <textarea
                      placeholder="Describe symptoms... (or use voice/photo)"
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                      className="w-full px-5 py-4 border rounded-xl mb-8 h-40 text-base focus:ring-indigo-500"
                    />
                    <div className="mb-10">
                      <label className="block text-lg font-medium mb-4">
                        Severity: {form.severity}/10
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={form.severity}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            severity: parseInt(e.target.value),
                          })
                        }
                        className="w-full h-3 rounded-lg bg-indigo-200 cursor-pointer"
                      />
                    </div>
                    <div className="mb-10">
                      <label className="block text-lg font-medium mb-4">
                        Log method
                      </label>
                      <div className="grid grid-cols-3 gap-6">
                        <button
                          type="button"
                          onClick={() => setForm({ ...form, type: "manual" })}
                          className={`py-6 rounded-xl flex flex-col items-center gap-3 border-2 text-lg transition-all ${
                            form.type === "manual"
                              ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md"
                              : "border-gray-300 hover:bg-gray-100"
                          }`}
                        >
                          <FileText className="w-9 h-9" />
                          Text
                        </button>
                        <button
                          type="button"
                          onClick={() => setForm({ ...form, type: "voice" })}
                          className={`py-6 rounded-xl flex flex-col items-center gap-3 border-2 text-lg transition-all ${
                            form.type === "voice"
                              ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md"
                              : "border-gray-300 hover:bg-gray-100"
                          }`}
                          disabled={isRecording}
                        >
                          <Mic className="w-9 h-9" />
                          Voice
                        </button>
                        <label
                          className={`py-6 rounded-xl flex flex-col items-center gap-3 border-2 cursor-pointer text-lg transition-all ${
                            form.type === "photo"
                              ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md"
                              : "border-gray-300 hover:bg-gray-100"
                          }`}
                        >
                          <Camera className="w-9 h-9" />
                          Photo
                          <input
                            type="file"
                            accept="image/*"
                            capture="environment"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                setForm({ ...form, type: "photo" });
                                const url = URL.createObjectURL(file);
                                setPhotoPreview(url);
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    {form.type === "voice" && (
                      <div className="mt-10 p-8 bg-indigo-50 rounded-2xl border border-indigo-200">
                        <div className="flex flex-col items-center gap-8">
                          <div className="flex gap-6">
                            <button
                              type="button"
                              onClick={startRecording}
                              disabled={isRecording}
                              className="flex items-center gap-4 px-10 py-5 bg-red-600 text-white rounded-xl hover:bg-red-700 disabled:opacity-60 text-lg shadow-md"
                            >
                              <Mic className="w-7 h-7" />
                              {isRecording ? "Recording..." : "Start Voice"}
                            </button>
                            {isRecording && (
                              <button
                                type="button"
                                onClick={stopRecording}
                                className="flex items-center gap-4 px-10 py-5 bg-gray-700 text-white rounded-xl hover:bg-gray-800 text-lg shadow-md"
                              >
                                <XCircle className="w-7 h-7" />
                                Stop
                              </button>
                            )}
                          </div>
                          {audioURL && (
                            <div className="w-full max-w-lg">
                              <audio
                                controls
                                src={audioURL}
                                className="w-full rounded-xl"
                              />
                              <p className="text-center text-gray-600 mt-4 text-lg">
                                Voice note captured
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {form.type === "photo" && photoPreview && (
                      <div className="mt-10">
                        <img
                          src={photoPreview}
                          alt="Symptom preview"
                          className="max-h-80 mx-auto rounded-2xl shadow-2xl border border-gray-200"
                        />
                        <p className="text-center text-gray-600 mt-4 text-lg">
                          Photo selected
                        </p>
                      </div>
                    )}

                    <div className="mt-12 flex justify-end gap-6">
                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false);
                          setPhotoPreview(null);
                          setAudioURL(null);
                        }}
                        className="px-10 py-4 border border-gray-300 rounded-xl hover:bg-gray-50 text-lg font-medium"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={submitSymptom}
                        className="px-10 py-4 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 text-lg shadow-md"
                      >
                        Submit Symptom
                      </button>
                    </div>
                  </div>
                )}

                <div className="symptom-history-list p-8">
                  {symptoms.length === 0 ? (
                    <div className="text-center text-gray-500 italic py-20 text-xl">
                      No symptoms logged yet. Use the button above to start
                      tracking.
                    </div>
                  ) : (
                    symptoms
                      .slice()
                      .reverse()
                      .map((s) => (
                        <div
                          key={s.id}
                          className="symptom-history-item mb-10 p-8 bg-gray-50 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
                        >
                          <div className="symptom-meta flex justify-between items-start mb-6 flex-wrap gap-4">
                            <div className="symptom-date-time flex gap-6 text-gray-700 text-lg">
                              <span className="flex items-center gap-3">
                                <Calendar className="w-7 h-7 text-indigo-600" />
                                {s.date}
                              </span>
                              <span className="flex items-center gap-3">
                                <Clock className="w-7 h-7 text-indigo-600" />
                                {s.time}
                              </span>
                            </div>
                            <span
                              className={`px-6 py-3 rounded-full text-base font-bold uppercase tracking-wide ${
                                s.riskLevel === "high"
                                  ? "bg-red-600 text-white animate-pulse"
                                  : s.riskLevel === "medium"
                                  ? "bg-orange-500 text-white"
                                  : "bg-green-600 text-white"
                              }`}
                            >
                              {s.riskLevel.toUpperCase()}
                            </span>
                          </div>
                          <p className="symptom-description text-xl font-medium mb-4">
                            {s.description}
                          </p>
                          <div className="symptom-details flex gap-10 text-gray-700 text-lg">
                            <span>
                              Severity: <strong>{s.severity}/10</strong>
                            </span>
                            <span>
                              Method:{" "}
                              <strong>
                                {s.type.charAt(0).toUpperCase() +
                                  s.type.slice(1)}
                              </strong>
                            </span>
                            <span className="text-indigo-600 font-medium">
                              AI assessed risk
                            </span>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            )}

            {tab === "checkins" && (
              <div className={`${ui.card} mt-16`}>
                <div className="patient-section-header flex justify-between items-center mb-10">
                  <div className="flex items-center gap-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                    <h2>Daily Check-Ins</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCheckIn(true)}
                    className="bg-green-600 text-white px-6 py-4 rounded-xl font-semibold hover:bg-green-700 shadow-md"
                  >
                    + New Check-In
                  </button>
                </div>
                <div className="checkin-history-list p-8 space-y-10">
                  {checkIns.length === 0 ? (
                    <div className="text-center text-gray-500 italic py-20 text-xl">
                      No check-ins yet. Add one using the button above.
                    </div>
                  ) : (
                    checkIns
                      .slice()
                      .sort((a, b) => {
                        const dateA = a.timestamp
                          ? new Date(a.timestamp)
                          : new Date(a.date);
                        const dateB = b.timestamp
                          ? new Date(b.timestamp)
                          : new Date(b.date);
                        return dateB - dateA;
                      })
                      .map((c) => (
                        <div
                          key={c.id}
                          className="p-8 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300"
                        >
                          <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
                            <div className="flex items-center gap-5 text-gray-700 text-lg">
                              <Calendar className="w-7 h-7 text-indigo-600" />
                              <span className="font-medium">{c.date}</span>
                              <Clock className="w-7 h-7 text-indigo-600" />
                              <span>{c.time || "—"}</span>
                            </div>
                            <div className="flex gap-4 flex-wrap">
                              <span
                                className={`px-6 py-3 rounded-full text-base font-semibold ${
                                  c.pain >= 7
                                    ? "bg-red-100 text-red-800 border border-red-300"
                                    : c.pain >= 4
                                    ? "bg-orange-100 text-orange-800 border border-orange-300"
                                    : "bg-green-100 text-green-800 border border-green-300"
                                }`}
                              >
                                Pain: {c.pain}/10
                              </span>
                              <span
                                className={`px-6 py-3 rounded-full text-base font-semibold ${
                                  c.dizziness
                                    ? "bg-red-100 text-red-800 border border-red-300"
                                    : "bg-green-100 text-green-800 border border-green-300"
                                }`}
                              >
                                Dizzy: {c.dizziness ? "YES" : "NO"}
                              </span>
                              <span
                                className={`px-6 py-3 rounded-full text-base font-semibold ${
                                  c.medication
                                    ? "bg-green-100 text-green-800 border border-green-300"
                                    : "bg-red-100 text-red-800 border border-red-300 font-bold"
                                }`}
                              >
                                Meds: {c.medication ? "YES ✓" : "NO ✗"}
                              </span>
                            </div>
                          </div>
                          {c.notes && (
                            <div className="mt-6 pt-6 border-t border-gray-200">
                              <p className="text-gray-800 text-lg">
                                <span className="font-medium">Note:</span>{" "}
                                {c.notes}
                              </p>
                            </div>
                          )}
                        </div>
                      ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            {showChat ? (
              <div className="card h-96 lg:h-[calc(100vh-2rem)] lg:sticky lg:top-6 overflow-hidden mt-6">
                <LiveChat
                  user={user}
                  otherUserId={user.doctorId}
                  otherUserName={doctor?.name || "Your Doctor"}
                  onClose={() => setShowChat(false)}
                />
              </div>
            ) : (
              <div className="card p-8 lg:sticky lg:top-6 mt-6">
                <div className="patient-section-header">
                  <MessageCircle className="w-8 h-8 text-purple-600" />
                  <h3>Quick Actions</h3>
                </div>
                <div className="space-y-8 mt-10">
                  <button
                    type="button"
                    onClick={() => setShowForm(true)}
                    className="w-full bg-gradient-to-r from-indigo-500 to-indigo-700 text-white p-8 rounded-2xl hover:from-indigo-600 hover:to-indigo-800 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col items-center gap-5 transform hover:-translate-y-1"
                  >
                    <FileText className="w-12 h-12" />
                    <p className="font-bold text-2xl">Log Symptom</p>
                    <p className="text-lg opacity-90">Track privately</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCheckIn(true)}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white p-8 rounded-2xl hover:from-green-600 hover:to-emerald-700 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col items-center gap-5 transform hover:-translate-y-1"
                  >
                    <CheckCircle className="w-12 h-12" />
                    <p className="font-bold text-2xl">Daily Check-In</p>
                    <p className="text-lg opacity-90">1 min update</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowChat(true)}
                    className="w-full bg-gradient-to-r from-purple-500 to-violet-700 text-white p-8 rounded-2xl hover:from-purple-600 hover:to-violet-800 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col items-center gap-5 transform hover:-translate-y-1"
                  >
                    <MessageCircle className="w-12 h-12" />
                    <p className="font-bold text-2xl">Chat Doctor</p>
                    <p className="text-lg opacity-90">Get help now</p>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showCheckIn && (
        <CheckInModal
          user={user}
          onClose={() => setShowCheckIn(false)}
          onDone={() => {
            setShowCheckIn(false);
            load();
          }}
        />
      )}
      <OptionsMenu isOpen={showOptions} onClose={() => setShowOptions(false)} />
    </div>
  );
};

export default PatientDashboard;
