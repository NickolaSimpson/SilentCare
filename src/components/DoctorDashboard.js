import React, { useState, useEffect } from "react";
import "../style.css";
import {
  Heart,
  LogOut,
  MessageCircle,
  ClipboardList,
  Shield,
  AlertCircle,
  User,
  Calendar,
  Clock,
  Pill,
  Stethoscope,
  FileText,
  Activity,
  X,
} from "lucide-react";
import { ui } from "../constants/ui";
import { API } from "../api/mockApi";
import LiveChat from "./LiveChat";
import TopNav from "../components/TopNav";

const DoctorDashboard = ({ user, onLogout }) => {
  const [newMed, setNewMed] = useState("");
  const [newMedDosage, setNewMedDosage] = useState("");
  const [newMedPurpose, setNewMedPurpose] = useState("");
  const [newRestriction, setNewRestriction] = useState("");
  const [doctorNote, setDoctorNote] = useState("");
  const [patients, setPatients] = useState([]);
  const [selected, setSelected] = useState(null);
  const [symptoms, setSymptoms] = useState([]);
  const [summary, setSummary] = useState(null);
  const [highRiskAlerts, setHighRiskAlerts] = useState([]);
  const [alertsLoading, setAlertsLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);

  // States for multiple separate expandable alert containers
  const [expandedAlerts, setExpandedAlerts] = useState(new Set());
  const [dismissedAlerts, setDismissedAlerts] = useState(new Set());

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    const p = await API.getPatients(user.id);
    setPatients(p);
    if (p.length > 0) selectPatient(p[0]);
  };

  const selectPatient = async (p) => {
    setSelected(p);
    const s = API.symptoms.filter((x) => x.patientId === p.id);
    const sum = await API.getSummary(p.id);
    setSymptoms(s);
    setSummary(sum);

    try {
      setAlertsLoading(true);
      const alerts = await API.getHighRiskAlerts(p.id);
      setHighRiskAlerts(alerts);
      setExpandedAlerts(new Set());
      setDismissedAlerts(new Set());
    } catch (err) {
      console.error("Failed to load high-risk alerts:", err);
    } finally {
      setAlertsLoading(false);
    }
    setShowChat(false);
  };

  const toggleExpand = (alertId) => {
    setExpandedAlerts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(alertId)) {
        newSet.delete(alertId);
      } else {
        newSet.add(alertId);
      }
      return newSet;
    });
  };

  const dismissAlert = (alertId) => {
    setDismissedAlerts((prev) => new Set(prev).add(alertId));
  };

  const addMedication = () => {
    if (!newMed.trim()) return;
    setSelected((prev) => ({
      ...prev,
      medicalRecord: {
        ...prev.medicalRecord,
        medications: [
          ...prev.medicalRecord.medications,
          {
            name: newMed,
            dosage: newMedDosage || "Not specified",
            purpose: newMedPurpose || "Not specified",
          },
        ],
      },
    }));
    setNewMed("");
    setNewMedDosage("");
    setNewMedPurpose("");
  };

  const addRestriction = () => {
    if (!newRestriction.trim()) return;
    setSelected((prev) => ({
      ...prev,
      medicalRecord: {
        ...prev.medicalRecord,
        restrictions: [...prev.medicalRecord.restrictions, newRestriction],
      },
    }));
    setNewRestriction("");
  };

  const saveDoctorNote = () => {
    if (!doctorNote.trim()) return;
    setSelected((prev) => ({
      ...prev,
      medicalRecord: {
        ...prev.medicalRecord,
        doctorNotes: doctorNote,
      },
    }));
    setDoctorNote("");
  };

  const activeAlerts = highRiskAlerts.filter((alert) => !dismissedAlerts.has(alert.id));

  return (
    <div className="min-h-screen bg-gray-50 doctor-page relative">
      <TopNav
        title="Doctor Portal"
        user={user}
        onLogout={onLogout}
        showChatToggle={!!selected}
        onChatToggle={() => setShowChat(!showChat)}
      />

      {/* ===== MULTIPLE SEPARATE EXPANDABLE HIGH RISK ALERT CONTAINERS ===== */}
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
              {/* Clickable Header */}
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
                <div className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}>
                  ▼
                </div>
              </div>

              {/* Expanded Content */}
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
                      Chat with Patient
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Patients List */}
          <div className={ui.card}>
            <div className="p-5 border-b">
              <h2 className="font-bold text-lg">My Patients</h2>
            </div>
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 overflow-y-auto max-h-[75vh]">
              {patients.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => selectPatient(p)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg hover:border-blue-300 hover:bg-blue-50/40 ${
                    selected?.id === p.id
                      ? "bg-blue-100 border-blue-500 shadow-md ring-2 ring-blue-400/50"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${
                        selected?.id === p.id ? "bg-blue-200" : "bg-gray-100"
                      }`}
                    >
                      <User
                        className={`w-8 h-8 ${
                          selected?.id === p.id ? "text-blue-700" : "text-gray-600"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-lg font-semibold truncate ${
                          selected?.id === p.id ? "text-blue-900" : "text-gray-900"
                        }`}
                      >
                        {p.name}
                      </p>
                      <p className="text-sm text-gray-600 truncate mt-0.5">{p.email}</p>
                      {p.medicalRecord && (
                        <p className="text-sm text-gray-500 mt-1.5 truncate">
                          {p.medicalRecord.surgery}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {selected && summary ? (
              <div className="space-y-6">
                {/* Doctor Actions */}
                <div className={ui.card + " p-6"}>
                  <h3 className="font-bold text-lg mb-4">Update Patient Care</h3>
                  <div className="mb-5">
                    <h4 className="font-semibold mb-2">Add Medication</h4>
                    <div className="flex gap-2">
                      <input
                        className="w-full border p-2 rounded"
                        placeholder="Medication name & dosage"
                        value={newMed}
                        onChange={(e) => setNewMed(e.target.value)}
                      />
                      <button
                        className="bg-indigo-600 text-white px-4 rounded"
                        onClick={addMedication}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                  <div className="mb-5">
                    <h4 className="font-semibold mb-2">Add Restriction</h4>
                    <div className="flex gap-2">
                      <input
                        className="w-full border p-2 rounded"
                        placeholder="Restriction (e.g. No heavy lifting)"
                        value={newRestriction}
                        onChange={(e) => setNewRestriction(e.target.value)}
                      />
                      <button
                        className="bg-indigo-600 text-white px-4 rounded"
                        onClick={addRestriction}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Doctor Notes (Overall State)</h4>
                    <textarea
                      className="w-full border p-3 rounded mb-3"
                      rows={4}
                      placeholder="Enter clinical notes about patient's overall state..."
                      value={doctorNote}
                      onChange={(e) => setDoctorNote(e.target.value)}
                    />
                    <button
                      className="bg-green-600 text-white px-6 py-2 rounded"
                      onClick={saveDoctorNote}
                    >
                      Save Notes
                    </button>
                  </div>
                </div>

                {/* Patient Info & Medical Record Summary */}
                <div className="card p-8">
                  <div className="patient-section-header flex items-center gap-4 mb-8">
                    <Stethoscope className="w-8 h-8 text-indigo-600" />
                    <h2 className="text-2xl font-bold">
                      Medical Record Summary – {selected.name}
                    </h2>
                  </div>
                  <div className="medical-summary-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="medical-info-item">
                      <label className="text-sm text-gray-600 block mb-1">Procedure</label>
                      <div className="value font-semibold text-lg">
                        {selected.medicalRecord.surgery || "None recorded"}
                      </div>
                    </div>
                    <div className="medical-info-item">
                      <label className="text-sm text-gray-600 block mb-1">Surgery Date</label>
                      <div className="value font-semibold text-lg">
                        {selected.medicalRecord.surgeryDate || "N/A"}
                      </div>
                    </div>
                    <div className="medical-info-item">
                      <label className="text-sm text-gray-600 block mb-1">Blood Type</label>
                      <div className="value font-semibold text-lg">
                        {selected.medicalRecord.bloodType || "N/A"}
                      </div>
                    </div>
                    <div className="medical-info-item">
                      <label className="text-sm text-gray-600 block mb-1">Follow-Up</label>
                      <div className="value font-semibold text-lg">
                        {selected.medicalRecord.followUpDate || "N/A"}
                      </div>
                    </div>
                  </div>

                  {selected.medicalRecord.allergies?.length > 0 && (
                    <div className="mt-12">
                      <div className="patient-section-header flex items-center gap-4">
                        <AlertCircle className="w-8 h-8 text-red-600" />
                        <h3 className="text-2xl font-bold">IMPORTANT: Known Allergies</h3>
                      </div>
                      <div className="allergies-known p-8 bg-red-50 border border-red-200 rounded-xl mt-4">
                        <div className="med-name text-2xl font-bold text-red-800 mb-2">
                          Known Allergies
                        </div>
                        <div className="med-dose text-xl text-red-700">
                          {selected.medicalRecord.allergies.join(" • ")}
                        </div>
                        <div className="med-use text-lg text-red-600 mt-4">
                          Always verify before any treatment or medication administration
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-12">
                    <div className="patient-section-header flex items-center gap-4">
                      <Pill className="w-8 h-8 text-purple-600" />
                      <h3 className="text-2xl font-bold">Prescribed Medications</h3>
                    </div>
                    <div className="prescribed-medications-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                      {selected.medicalRecord.medications.map((med, i) => (
                        <div
                          key={i}
                          className="med-item p-6 bg-white rounded-xl border border-gray-200 shadow-sm"
                        >
                          <div className="med-name text-xl font-semibold text-gray-900">
                            {med.name}
                          </div>
                          <div className="med-dose text-lg text-gray-700 mt-1">
                            {med.dosage}
                          </div>
                          {med.purpose && (
                            <div className="med-use text-gray-600 mt-2">{med.purpose}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {selected.medicalRecord.doctorNotes && (
                    <div className="mt-12">
                      <div className="patient-section-header flex items-center gap-4">
                        <FileText className="w-8 h-8 text-indigo-600" />
                        <h3 className="text-2xl font-bold">Doctor Notes</h3>
                      </div>
                      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mt-4">
                        <p className="text-gray-800 font-medium text-lg">
                          {selected.medicalRecord.doctorNotes}
                        </p>
                      </div>
                    </div>
                  )}

                  {selected.medicalRecord.restrictions.length > 0 && (
                    <div className="mt-12">
                      <div className="patient-section-header flex items-center gap-4">
                        <Activity className="w-8 h-8 text-blue-600" />
                        <h3 className="text-2xl font-bold">Activity Restrictions</h3>
                      </div>
                      <div className="restrictions-list space-y-4 mt-6">
                        {selected.medicalRecord.restrictions.map((r, i) => (
                          <div
                            key={i}
                            className="restriction-warning p-5 bg-white rounded-xl border border-gray-200 shadow-sm"
                          >
                            <div className="flex items-center gap-4">
                              <AlertCircle className="w-7 h-7 text-blue-600" />
                              <span className="text-lg font-medium">{r}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Stats Grid */}
                <div className="stats-container card p-6">
                  <div className="stats-grid mb-6">
                    <div className="stat-item">
                      <div className="stat-number">{summary.totalLogs}</div>
                      <div className="stat-label">Total Logs</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number">{summary.avgSeverity}/10</div>
                      <div className="stat-label">Avg Severity</div>
                    </div>
                    <div className="stat-item">
                      <div
                        className={`stat-number ${
                          summary.highRisk > 0 ? "text-red-600 font-bold animate-pulse" : "text-red-600"
                        }`}
                      >
                        {summary.highRisk}
                      </div>
                      <div className="stat-label">High Risk</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number">{summary.adherence}%</div>
                      <div className="stat-label">Adherence</div>
                    </div>
                  </div>
                </div>

                {/* High Risk Alerts Section (now points to top popups) */}
                <div className="card p-6 border-t-4 border-red-500">
                  <div className="flex items-center gap-3 mb-6">
                    <AlertCircle className="w-8 h-8 text-red-600" />
                    <h3 className="text-2xl font-bold text-red-800">
                      High Risk Alerts – Patient: {selected.name}
                    </h3>
                  </div>
                  {alertsLoading ? (
                    <div className="text-center py-10 text-gray-500 text-lg">Loading alerts...</div>
                  ) : highRiskAlerts.length === 0 ? (
                    <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-xl text-center">
                      <p className="text-green-800 text-lg font-medium">
                        No active high-risk alerts for this patient.
                      </p>
                    </div>
                  ) : (
                    <div className="text-red-700 text-center py-8">
                      High risk alerts appear as expandable cards at the top of the screen.
                    </div>
                  )}
                </div>

                {/* AI Clinical Narrative */}
                <div className="ai-narrative-container card p-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-indigo-600" />
                    AI-Generated Clinical Narrative
                  </h3>
                  <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono bg-white p-4 rounded-lg border border-gray-200">
                    {summary.narrative}
                  </pre>
                </div>

                {/* Symptom Timeline */}
                <div className="symptom-timeline-container card mt-6">
                  <div className="p-5 border-b">
                    <h3 className="font-bold text-lg">Symptom Timeline</h3>
                  </div>
                  <div className="divide-y">
                    {symptoms
                      .slice()
                      .reverse()
                      .map((s) => (
                        <div key={s.id} className="timeline-entry p-5">
                          <div className="timeline-meta flex justify-between items-center mb-2 flex-wrap gap-3">
                            <div className="timeline-date-time flex gap-4 text-gray-600">
                              <span className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" /> {s.date}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4" /> {s.time}
                              </span>
                            </div>
                            <span
                              className={`px-4 py-1 rounded-full text-sm font-bold uppercase ${
                                s.riskLevel === "high"
                                  ? "bg-red-600 text-white"
                                  : s.riskLevel === "medium"
                                  ? "bg-orange-500 text-white"
                                  : "bg-green-600 text-white"
                              }`}
                            >
                              {s.riskLevel.toUpperCase()} RISK
                            </span>
                          </div>
                          <p className="text-gray-800 mb-2">{s.description}</p>
                          <div className="flex gap-6 text-sm text-gray-600">
                            <span>
                              Severity: <span className="font-semibold">{s.severity}/10</span>
                            </span>
                            <span>
                              Method: <span className="font-semibold capitalize">{s.type}</span>
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="card p-10 text-center text-gray-600">
                <p className="text-xl font-medium">
                  Select a patient from the list to view their details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right-side Chat Panel */}
      {showChat && selected && (
        <div className="fixed inset-y-0 right-0 w-full md:w-96 lg:w-[480px] bg-white shadow-2xl z-50 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gray-50">
            <h3 className="font-bold text-lg truncate">Chat with {selected.name}</h3>
            <button
              onClick={() => setShowChat(false)}
              className="text-gray-600 hover:text-gray-900"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 overflow-hidden">
            <LiveChat
              user={user}
              otherUserId={selected.id}
              otherUserName={selected.name}
              onClose={() => setShowChat(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;