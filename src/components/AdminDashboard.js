import "../style.css";
import React, { useState, useEffect } from "react";
import { Shield, LogOut, Search, UserPlus, Edit } from "lucide-react";
import { ui } from "../constants/ui";
import { API } from "../api/mockApi";
import TopNav from "../components/TopNav"; // adjust path if needed
import "../style.css";
const AdminDashboard = ({ user, onLogout }) => {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    doctorId: "",
    surgery: "",
    surgeryDate: "",
    surgeon: "",
    hospital: "",
    bloodType: "",
    followUpDate: "",
    incisionCare: "",
    medications: "",
    allergies: "",
    restrictions: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelation: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // States for Find & Update patient
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [updateForm, setUpdateForm] = useState({
    doctorIdToAdd: "",
    medications: "",
    restrictions: "",
    incisionCare: "",
    // Fields start empty - ready for new input
  });

  useEffect(() => {
    const loadedDoctors = API.users.filter((u) => u.role === "doctor");
    setDoctors(loadedDoctors);
    if (loadedDoctors.length > 0) {
      setForm((f) => ({ ...f, doctorId: loadedDoctors[0].id }));
      setUpdateForm((uf) => ({ ...uf, doctorIdToAdd: loadedDoctors[0].id }));
    }
  }, []);

  // Add NEW patient
  const handleAddPatient = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      const medications = form.medications
        .split(";")
        .map((m) => {
          const [name, dosage] = m.split(",").map((s) => s.trim());
          return name ? { name, dosage: dosage || "", purpose: "" } : null;
        })
        .filter(Boolean);

      const allergies = form.allergies
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean);
      const restrictions = form.restrictions
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean);
      const emergencyContact = form.emergencyContactName.trim()
        ? {
            name: form.emergencyContactName.trim(),
            phone: form.emergencyContactPhone.trim(),
            relation: form.emergencyContactRelation.trim(),
          }
        : null;

      await API.addPatientWithInfo({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password.trim() || "patient123",
        doctorIds: [Number(form.doctorId)], // array
        surgery: form.surgery.trim(),
        surgeryDate: form.surgeryDate || null,
        surgeon: form.surgeon.trim(),
        hospital: form.hospital.trim(),
        bloodType: form.bloodType.trim(),
        followUpDate: form.followUpDate || null,
        incisionCare: form.incisionCare.trim(),
        medications,
        allergies,
        restrictions,
        emergencyContact,
      });

      setSuccess(true);
      setForm({
        name: "",
        email: "",
        password: "",
        doctorId: doctors[0]?.id || "",
        surgery: "",
        surgeryDate: "",
        surgeon: "",
        hospital: "",
        bloodType: "",
        followUpDate: "",
        incisionCare: "",
        medications: "",
        allergies: "",
        restrictions: "",
        emergencyContactName: "",
        emergencyContactPhone: "",
        emergencyContactRelation: "",
      });
    } catch (err) {
      setError(err.message || "Failed to add patient");
    } finally {
      setLoading(false);
    }
  };

  // Search patients
  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase().trim();
    const results = API.users.filter(
      (u) =>
        u.role === "patient" &&
        (u.name.toLowerCase().includes(query) ||
          u.email.toLowerCase().includes(query))
    );

    setSearchResults(results);
  };

  // Select patient → show update form with EMPTY fields
  const selectPatientForEdit = (patient) => {
    setSelectedPatient(patient);
    // Reset fields to empty - ready for new additions/updates
    setUpdateForm({
      doctorIdToAdd: doctors[0]?.id || "",
      medications: "",
      restrictions: "",
      incisionCare: "",
    });
  };

  // Save updates (add doctor + add new medical info)
  const handleSaveUpdate = () => {
    if (!selectedPatient) return;

    const patientIndex = API.users.findIndex(
      (u) => u.id === selectedPatient.id
    );
    if (patientIndex === -1) return;

    const updatedPatient = { ...API.users[patientIndex] };

    // Add new doctor (append, no removal)
    if (updateForm.doctorIdToAdd) {
      const newId = Number(updateForm.doctorIdToAdd);
      updatedPatient.doctorIds = [...(updatedPatient.doctorIds || []), newId];
    }

    // Add new/updated medical info (append or replace as needed)
    if (updateForm.medications.trim()) {
      const newMeds = updateForm.medications
        .split(";")
        .map((m) => {
          const [name, dosage] = m.split(",").map((s) => s.trim());
          return name ? { name, dosage: dosage || "", purpose: "" } : null;
        })
        .filter(Boolean);
      updatedPatient.medicalRecord.medications = [
        ...(updatedPatient.medicalRecord?.medications || []),
        ...newMeds,
      ];
    }

    if (updateForm.restrictions.trim()) {
      const newRestrictions = updateForm.restrictions
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean);
      updatedPatient.medicalRecord.restrictions = [
        ...(updatedPatient.medicalRecord?.restrictions || []),
        ...newRestrictions,
      ];
    }

    if (updateForm.incisionCare.trim()) {
      updatedPatient.medicalRecord.incisionCare =
        updateForm.incisionCare.trim();
    }

    API.users[patientIndex] = updatedPatient;

    alert(`Patient ${selectedPatient.name} updated successfully!`);
    setSelectedPatient(null);
    setSearchResults([]);
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav title="Admin Portal" user={user} onLogout={onLogout} />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-center">Admin Controls</h2>

        {/* === FIND & UPDATE/ADD DOCTOR & INFO === */}
        <div className="bg-white rounded-xl shadow p-6 mb-12">
          <h3 className="text-2xl font-bold mb-5 flex items-center gap-3">
            <Search className="w-7 h-7 text-indigo-600" />
            Find Patient to Add Doctor & Info
          </h3>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Search patient by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className={`${ui.input} flex-1`}
            />
            <button
              onClick={handleSearch}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 whitespace-nowrap"
            >
              Search
            </button>
          </div>

          {searchResults.length > 0 ? (
            <div className="space-y-6">
              {searchResults.map((patient) => (
                <div
                  key={patient.id}
                  className="p-5 border border-gray-200 rounded-lg bg-gray-50 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                >
                  <div>
                    <p className="font-bold text-lg">{patient.name}</p>
                    <p className="text-sm text-gray-600">{patient.email}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Current Doctors:{" "}
                      {patient.doctorIds
                        ?.map((id) => doctors.find((d) => d.id === id)?.name)
                        .filter(Boolean)
                        .join(", ") || "None"}
                    </p>
                  </div>
                  <button
                    onClick={() => selectPatientForEdit(patient)}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
                  >
                    <Edit className="w-5 h-5" />
                    Add Doctor & Info
                  </button>
                </div>
              ))}
            </div>
          ) : searchQuery.trim() ? (
            <p className="text-center text-gray-500 py-6">
              No patients found matching "{searchQuery}"
            </p>
          ) : null}
        </div>

        {/* === UPDATE FORM (appears when patient selected) - FIELDS EMPTY === */}
        {selectedPatient && (
          <div className="bg-white rounded-xl shadow p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center">
              Update Patient: {selectedPatient.name}
            </h3>

            <div className="space-y-6">
              {/* Add Another Doctor */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Add Another Doctor (existing ones stay)
                </label>
                <select
                  value={updateForm.doctorIdToAdd}
                  onChange={(e) =>
                    setUpdateForm({
                      ...updateForm,
                      doctorIdToAdd: e.target.value,
                    })
                  }
                  className={ui.input}
                >
                  <option value="">Select Doctor to Add</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.specialty || "General"})
                    </option>
                  ))}
                </select>
              </div>

              {/* Medications - empty for new input */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Add/Update Medications (Name,Dosage; next...)
                </label>
                <textarea
                  value={updateForm.medications}
                  onChange={(e) =>
                    setUpdateForm({
                      ...updateForm,
                      medications: e.target.value,
                    })
                  }
                  className={`${ui.input} h-32`}
                  placeholder="Enter new or additional meds here..."
                />
              </div>

              {/* Restrictions */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Add/Update Restrictions (comma separated)
                </label>
                <textarea
                  value={updateForm.restrictions}
                  onChange={(e) =>
                    setUpdateForm({
                      ...updateForm,
                      restrictions: e.target.value,
                    })
                  }
                  className={`${ui.input} h-24`}
                  placeholder="Enter new or additional restrictions here..."
                />
              </div>

              {/* Incision Care */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Add/Update Incision Care
                </label>
                <textarea
                  value={updateForm.incisionCare}
                  onChange={(e) =>
                    setUpdateForm({
                      ...updateForm,
                      incisionCare: e.target.value,
                    })
                  }
                  className={`${ui.input} h-24`}
                  placeholder="Enter new or updated incision care instructions..."
                />
              </div>

              {/* Save / Cancel */}
              <div className="flex justify-end gap-4 mt-6">
                <button
                  onClick={() => setSelectedPatient(null)}
                  className="bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveUpdate}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
                >
                  Save Updates
                </button>
              </div>
            </div>
          </div>
        )}

        {/* === ADD NEW PATIENT FORM === */}
        <div className="bg-white rounded-xl shadow p-8">
          <h3 className="text-2xl font-bold mb-6 text-center flex items-center justify-center gap-3">
            <UserPlus className="w-7 h-7 text-indigo-600" />
            Add New Patient
          </h3>

          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6 text-center">
              Patient added successfully!
            </div>
          )}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleAddPatient} className="space-y-6">
            {/* Patient Basics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className={ui.input}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className={ui.input}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  type="text"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="Default: patient123"
                  className={ui.input}
                />
              </div>
            </div>

            {/* Doctor Assignment */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Assign to Doctor *
              </label>
              <select
                value={form.doctorId}
                onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                required
                className={ui.input}
              >
                <option value="">Select Doctor</option>
                {doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} {d.specialty ? `(${d.specialty})` : ""}
                  </option>
                ))}
              </select>
            </div>

            {/* Medical Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Surgery
                </label>
                <input
                  type="text"
                  value={form.surgery}
                  onChange={(e) =>
                    setForm({ ...form, surgery: e.target.value })
                  }
                  className={ui.input}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Surgery Date
                </label>
                <input
                  type="date"
                  value={form.surgeryDate}
                  onChange={(e) =>
                    setForm({ ...form, surgeryDate: e.target.value })
                  }
                  className={ui.input}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Surgeon
                </label>
                <input
                  type="text"
                  value={form.surgeon}
                  onChange={(e) =>
                    setForm({ ...form, surgeon: e.target.value })
                  }
                  className={ui.input}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Hospital
                </label>
                <input
                  type="text"
                  value={form.hospital}
                  onChange={(e) =>
                    setForm({ ...form, hospital: e.target.value })
                  }
                  className={ui.input}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Blood Type
                </label>
                <input
                  type="text"
                  value={form.bloodType}
                  onChange={(e) =>
                    setForm({ ...form, bloodType: e.target.value })
                  }
                  className={ui.input}
                  placeholder="O+"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Follow-up Date
                </label>
                <input
                  type="date"
                  value={form.followUpDate}
                  onChange={(e) =>
                    setForm({ ...form, followUpDate: e.target.value })
                  }
                  className={ui.input}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Incision Care
              </label>
              <textarea
                value={form.incisionCare}
                onChange={(e) =>
                  setForm({ ...form, incisionCare: e.target.value })
                }
                className={`${ui.input} h-24`}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Medications (Name,Dosage; next...)
                </label>
                <textarea
                  value={form.medications}
                  onChange={(e) =>
                    setForm({ ...form, medications: e.target.value })
                  }
                  className={`${ui.input} h-32`}
                  placeholder="Oxycodone 5mg,1 tablet every 6h; Ibuprofen 600mg,1 tablet every 8h"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Allergies (comma separated)
                </label>
                <textarea
                  value={form.allergies}
                  onChange={(e) =>
                    setForm({ ...form, allergies: e.target.value })
                  }
                  className={`${ui.input} h-32`}
                  placeholder="Penicillin, Latex, Sulfa"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Restrictions (comma separated)
              </label>
              <textarea
                value={form.restrictions}
                onChange={(e) =>
                  setForm({ ...form, restrictions: e.target.value })
                }
                className={`${ui.input} h-24`}
                placeholder="No lifting >10lbs, No bending, No driving"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Emergency Contact Name
                </label>
                <input
                  type="text"
                  value={form.emergencyContactName}
                  onChange={(e) =>
                    setForm({ ...form, emergencyContactName: e.target.value })
                  }
                  className={ui.input}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  value={form.emergencyContactPhone}
                  onChange={(e) =>
                    setForm({ ...form, emergencyContactPhone: e.target.value })
                  }
                  className={ui.input}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Relation
                </label>
                <input
                  type="text"
                  value={form.emergencyContactRelation}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      emergencyContactRelation: e.target.value,
                    })
                  }
                  className={ui.input}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className={`${ui.buttonPrimary} px-10 py-3 text-lg`}
              >
                {loading ? "Adding..." : "Add New Patient"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
