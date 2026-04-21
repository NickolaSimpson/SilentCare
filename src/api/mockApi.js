import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jehwadyvgbxhmyrynivj.supabase.co";
const supabaseAnonKey = "sb_publishable_bMHLG5qdA1ZNf7gs594ESw_1YEUE0cQ";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Enhanced Mock API with Medical Records and Live Chat
export const API = {
  users: [
    {
      id: 3,
      email: "patient2@test.com",
      password: "patient456",
      role: "patient",
      name: "Emily Carter",
      doctorId: 2,
      medicalRecord: {
        surgery: "Cervical Disc Replacement (C5-C6)",
        surgeryDate: "2026-02-01",
        surgeon: "Dr. Sarah Smith",
        hospital: "Memorial Medical Center",
        medications: [
          {
            name: "Tramadol 50mg",
            dosage: "1 tablet every 6 hours as needed",
            purpose: "Moderate pain",
          },
          {
            name: "Cyclobenzaprine 10mg",
            dosage: "1 tablet at bedtime",
            purpose: "Muscle spasm",
          },
          {
            name: "Acetaminophen 1000mg",
            dosage: "1 tablet every 6 hours",
            purpose: "Pain and fever",
          },
        ],
        allergies: ["Sulfa drugs"],
        bloodType: "A-",
        emergencyContact: {
          name: "Michael Carter",
          phone: "555-0987",
          relation: "Husband",
        },
        restrictions: [
          "No overhead reaching for 6 weeks",
          "No driving until cleared",
          "Wear cervical collar as instructed",
        ],
        followUpDate: "2026-02-15",
        incisionCare: "Keep incision dry, change dressing daily",
      },
    },
    {
      id: 1,
      email: "patient@test.com",
      password: "patient123",
      role: "patient",
      name: "John Doe",
      doctorId: 2,
      medicalRecord: {
        surgery: "Lumbar Spinal Fusion (L4-L5)",
        surgeryDate: "2026-01-10",
        surgeon: "Dr. Sarah Smith",
        hospital: "Memorial Medical Center",
        medications: [
          {
            name: "Oxycodone 5mg",
            dosage: "1 tablet every 6 hours as needed",
            purpose: "Pain management",
          },
          {
            name: "Ibuprofen 600mg",
            dosage: "1 tablet every 8 hours",
            purpose: "Inflammation",
          },
          {
            name: "Gabapentin 300mg",
            dosage: "1 capsule 3 times daily",
            purpose: "Nerve pain",
          },
          {
            name: "Docusate 100mg",
            dosage: "1 capsule twice daily",
            purpose: "Stool softener",
          },
        ],
        allergies: ["Penicillin", "Latex"],
        bloodType: "O+",
        emergencyContact: {
          name: "Jane Doe",
          phone: "555-0123",
          relation: "Spouse",
        },
        restrictions: [
          "No lifting over 10 lbs",
          "No bending or twisting",
          "No driving for 2 weeks",
        ],
        followUpDate: "2026-01-24",
        incisionCare: "Keep dry for 48 hours, clean with mild soap after",
      },
    },
    {
      id: 2,
      email: "doctor@test.com",
      password: "doctor123",
      role: "doctor",
      name: "Dr. Sarah Smith",
      specialty: "Orthopedic Spine Surgery",
    },
    {
      id: 5,
      email: "doctor2@test.com",
      password: "doctor456",
      role: "doctor",
      name: "Dr. Michael Rivera",
      specialty: "Neurological Surgery",
    },
    {
      id: 6,
      email: "doctor3@test.com",
      password: "doctor789",
      role: "doctor",
      name: "Dr. Lisa Chen",
      specialty: "Orthopedic Trauma",
    },
    {
      id: 7,
      email: "doctor4@test.com",
      password: "doctor101",
      role: "doctor",
      name: "Dr. James Patel",
      specialty: "Spine & Sports Medicine",
    },
    {
      id: 4,
      email: "admin@test.com",
      password: "admin123",
      role: "admin",
      name: "Administrator",
    },
  ],

  symptoms: [
    // John Doe (id:1)
    {
      id: 1,
      patientId: 1,
      date: "2026-01-12",
      time: "14:30",
      description: "Mild headache after surgery",
      severity: 4,
      riskLevel: "low",
      type: "manual",
    },
    {
      id: 2,
      patientId: 1,
      date: "2026-01-13",
      time: "09:15",
      description: "Incision site feels warm and red",
      severity: 6,
      riskLevel: "medium",
      type: "photo",
    },
    {
      id: 3,
      patientId: 1,
      date: "2026-01-14",
      time: "11:00",
      description: "Sharp pain radiating down left leg",
      severity: 8,
      riskLevel: "high",
      type: "voice",
    },
    {
      id: 4,
      patientId: 1,
      date: "2026-01-20",
      time: "08:45",
      description: "Chest pain and shortness of breath today",
      severity: 9,
      riskLevel: "high",
      type: "manual",
    },
    {
      id: 5,
      patientId: 1,
      date: "2026-01-22",
      time: "15:20",
      description: "Heavy bleeding soaking through dressing",
      severity: 8,
      riskLevel: "high",
      type: "photo",
    },
    {
      id: 6,
      patientId: 1,
      date: "2026-01-25",
      time: "10:10",
      description: "Both legs feel weak and numb, trouble walking",
      severity: 9,
      riskLevel: "high",
      type: "manual",
    },
    // Emily Carter (id:3)
    {
      id: 7,
      patientId: 3,
      date: "2026-02-05",
      time: "13:00",
      description: "Neck stiffness and mild pain",
      severity: 4,
      riskLevel: "low",
      type: "manual",
    },
    {
      id: 8,
      patientId: 3,
      date: "2026-02-08",
      time: "09:30",
      description: "Fever 101.2 and incision red and warm",
      severity: 7,
      riskLevel: "medium",
      type: "manual",
    },
    {
      id: 9,
      patientId: 3,
      date: "2026-02-10",
      time: "16:45",
      description: "Fever 102.8 chills red swollen pus from incision",
      severity: 9,
      riskLevel: "high",
      type: "photo",
    },
    {
      id: 10,
      patientId: 3,
      date: "2026-02-12",
      time: "11:15",
      description: "Severe chest pressure and nausea after taking meds",
      severity: 8,
      riskLevel: "high",
      type: "manual",
    },
  ],

  checkIns: [
    // John Doe
    {
      id: 1,
      patientId: 1,
      date: "2026-01-12",
      time: "08:45",
      timestamp: "2026-01-12T08:45:00.000Z",
      pain: 3,
      dizziness: false,
      medication: true,
      notes: "Feeling better today",
    },
    {
      id: 2,
      patientId: 1,
      date: "2026-01-13",
      time: "07:30",
      timestamp: "2026-01-13T07:30:00.000Z",
      pain: 5,
      dizziness: true,
      medication: true,
      notes: "Some dizziness when standing",
    },
    {
      id: 3,
      patientId: 1,
      date: "2026-01-21",
      time: "07:00",
      timestamp: "2026-01-21T07:00:00.000Z",
      pain: 8,
      dizziness: true,
      medication: true,
      notes: "Chest discomfort started this morning",
    },
    {
      id: 4,
      patientId: 1,
      date: "2026-01-23",
      time: "06:30",
      timestamp: "2026-01-23T06:30:00.000Z",
      pain: 7,
      dizziness: false,
      medication: false,
      notes: "Dressing soaked with blood overnight",
    },
    // Emily Carter
    {
      id: 5,
      patientId: 3,
      date: "2026-02-06",
      time: "08:20",
      timestamp: "2026-02-06T08:20:00.000Z",
      pain: 4,
      dizziness: false,
      medication: true,
      notes: "Neck sore but manageable",
    },
    {
      id: 6,
      patientId: 3,
      date: "2026-02-09",
      time: "07:45",
      timestamp: "2026-02-09T07:45:00.000Z",
      pain: 6,
      dizziness: false,
      medication: true,
      notes: "Incision looks angry, feverish",
    },
    {
      id: 7,
      patientId: 3,
      date: "2026-02-11",
      time: "09:10",
      timestamp: "2026-02-11T09:10:00.000Z",
      pain: 8,
      dizziness: true,
      medication: true,
      notes: "Feeling hot and shivery, incision draining",
    },
  ],

  messages: [
    {
      id: 1,
      patientId: 1,
      doctorId: 2,
      senderId: 2,
      senderName: "Dr. Sarah Smith",
      message: "Hi John, how are you feeling today?",
      timestamp: "2026-01-14 10:30",
      isEmergency: false,
    },
    {
      id: 2,
      patientId: 1,
      doctorId: 2,
      senderId: 1,
      senderName: "John Doe",
      message: "Having some leg pain",
      timestamp: "2026-01-14 10:35",
      isEmergency: true,
    },
    {
      id: 3,
      patientId: 1,
      doctorId: 2,
      senderId: 2,
      senderName: "Dr. Sarah Smith",
      message: "Can you describe the pain? Is it sharp or dull?",
      timestamp: "2026-01-14 10:37",
      isEmergency: false,
    },
  ],

  login: async (email, password) => {
    await new Promise((r) => setTimeout(r, 500));
    const user = API.users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      const { password: _, ...safe } = user;
      return { success: true, user: safe, token: "jwt-" + user.id };
    }
    return { success: false, message: "Invalid credentials" };
  },

  register: async (email, password, name, role) => {
    await new Promise((r) => setTimeout(r, 500));
    if (API.users.find((u) => u.email === email)) {
      return { success: false, message: "Email already exists" };
    }
    const newUser = {
      id: API.users.length + 1,
      email,
      password,
      name,
      role,
      doctorId: role === "patient" ? 2 : null,
      medicalRecord:
        role === "patient"
          ? {
              surgery: "Not specified",
              medications: [],
              allergies: [],
              restrictions: [],
            }
          : null,
    };
    API.users.push(newUser);
    const { password: _, ...safe } = newUser;
    return { success: true, user: safe, token: "jwt-" + newUser.id };
  },

  addPatientWithInfo: async (patientData) => {
    await new Promise((r) => setTimeout(r, 500));
    if (API.users.find((u) => u.email === patientData.email)) {
      throw new Error("Email already exists");
    }
    const newId = API.users.length + 1;
    const newPatient = {
      id: newId,
      email: patientData.email,
      password: patientData.password || "patient123",
      name: patientData.name,
      role: "patient",
      doctorId: patientData.doctorId,
      medicalRecord: {
        surgery: patientData.surgery || "Not specified",
        surgeryDate: patientData.surgeryDate || null,
        surgeon: patientData.surgeon || null,
        hospital: patientData.hospital || null,
        medications: patientData.medications || [],
        allergies: patientData.allergies || [],
        bloodType: patientData.bloodType || null,
        emergencyContact: patientData.emergencyContact || null,
        restrictions: patientData.restrictions || [],
        followUpDate: patientData.followUpDate || null,
        incisionCare: patientData.incisionCare || null,
      },
    };
    API.users.push(newPatient);
    return newPatient;
  },

  addSymptom: async (s) => {
    await new Promise((r) => setTimeout(r, 300));
    const risk = API.assessRisk(s.description, s.severity);
    const newS = { id: API.symptoms.length + 1, ...s, riskLevel: risk };
    API.symptoms.push(newS);
    return newS;
  },

  assessRisk: (desc, sev) => {
    let score = Number(sev) || 0;
    if (!desc) return score >= 11 ? "high" : score >= 6 ? "medium" : "low";

    const text = desc.toLowerCase().trim();
    const criticalKeywords = [
      "chest",
      "heart",
      "cardiac",
      "infarct",
      "bleed",
      "bleeding",
      "blood",
      "hemorrhage",
      "stroke",
      "paralys",
      "paraly",
      "numb",
      "weakness",
      "seizure",
      "choke",
      "arrest",
    ];
    const urgentKeywords = [
      "breath",
      "breathe",
      "breathing",
      "short",
      "dizzy",
      "dizziness",
      "faint",
      "fever",
      "febrile",
      "infect",
      "red",
      "hot",
      "pus",
      "swollen",
      "swell",
      "warm",
      "drain",
    ];
    const severePainKeywords = [
      "unbearable",
      "worst",
      "excruciating",
      "intense",
      "severe",
      "sharp",
      "stabbing",
      "radiating",
      "shooting",
      "burning",
    ];

    if (criticalKeywords.some((kw) => text.includes(kw))) score += 7;
    if (urgentKeywords.some((kw) => text.includes(kw))) score += 5;
    if (severePainKeywords.some((kw) => text.includes(kw))) score += 4;
    if (text.includes("pain") || text.includes("ache")) score += 2;
    if (text.includes("leg") || text.includes("arm") || text.includes("radiat"))
      score += 3;
    if (text.includes("nausea") || text.includes("vomit")) score += 2;
    if (text.includes("emergency") || text.includes("911")) score += 8;

    if (score >= 11) return "high";
    if (score >= 6) return "medium";
    return "low";
  },

  detectCriticalPatterns: (desc) => {
    if (!desc) return null;
    const text = desc.toLowerCase().trim();
    const hasAll = (words) => words.every((word) => text.includes(word));
    const hasAtLeast = (words, minCount) => {
      const matches = words.filter((word) => text.includes(word));
      return matches.length >= minCount;
    };

    if (
      hasAll(["chest", "pain"]) ||
      hasAll(["chest", "pressure"]) ||
      hasAll(["short", "breath"]) ||
      hasAll(["chest", "pain", "breath"]) ||
      hasAll(["chest", "pain", "short", "breath"]) ||
      hasAll(["chest", "pain", "sweating", "nausea"]) ||
      hasAtLeast(["chest", "pain", "breath", "sweat", "nausea", "arm"], 4)
    ) {
      return {
        type: "cardio_pulmonary",
        priority: "critical",
        urgency: "immediate",
        recommendation:
          "🚨 IMMEDIATE MEDICAL ATTENTION REQUIRED: Possible heart or lung emergency.",
        reasoning:
          "Chest pain with breathing issues, sweating, nausea or arm symptoms is a high-risk combination after surgery.",
        nextSteps: [
          "Call 911 or go to ER immediately",
          "Do not drive yourself",
          "Chew 325mg aspirin if not allergic (unless told otherwise)",
          "Note time symptoms began",
        ],
      };
    }

    if (
      hasAll(["fever", "red"]) ||
      hasAll(["fever", "incision"]) ||
      hasAll(["pus", "incision"]) ||
      hasAll(["fever", "red", "swollen"]) ||
      hasAll(["fever", "chills", "sweats"]) ||
      hasAll(["fever", "red", "warm", "drainage"]) ||
      hasAtLeast(["fever", "red", "swollen", "pus", "warm", "incision"], 4)
    ) {
      return {
        type: "infection_sepsis",
        priority: "critical",
        urgency: "immediate",
        recommendation:
          "⚠️ URGENT: Likely surgical site infection – needs immediate evaluation.",
        reasoning:
          "Fever + redness/swelling/warmth/pus/drainage is a dangerous combination indicating possible deep infection.",
        nextSteps: [
          "Contact surgeon or go to ER today",
          "Record temperature every 1–2 hours",
          "Do not put heat or cream on incision",
          "Expect possible blood tests & antibiotics",
        ],
      };
    }

    if (
      hasAll(["leg", "numb", "weak"]) ||
      hasAll(["both", "legs", "weak"]) ||
      hasAll(["can't", "move", "legs"]) ||
      hasAll(["saddle", "numbness"]) ||
      hasAll(["bowel", "bladder", "control"]) ||
      hasAll(["leg", "weakness", "numbness"]) ||
      hasAtLeast(["leg", "numb", "weak", "saddle", "bladder", "bowel"], 3)
    ) {
      return {
        type: "neuro_compression",
        priority: "critical",
        urgency: "immediate",
        recommendation:
          "🚨 NEUROSURGICAL EMERGENCY: Suspected cauda equina syndrome or cord compression.",
        reasoning:
          "Leg weakness + numbness (especially both legs or saddle area) + bowel/bladder changes after spine surgery is a surgical emergency.",
        nextSteps: [
          "Go to ER with neurosurgery capability NOW",
          "Do not walk if legs are very weak",
          "Time is critical to prevent permanent paralysis",
          "Tell staff: recent spinal surgery + new neuro symptoms",
        ],
      };
    }

    if (
      hasAll(["heavy", "bleeding"]) ||
      hasAll(["bleeding", "soaking"]) ||
      hasAll(["bleeding", "won't", "stop"]) ||
      hasAll(["increasing", "bleeding", "incision"])
    ) {
      return {
        type: "hemorrhage",
        priority: "critical",
        urgency: "immediate",
        recommendation:
          "⚠️ URGENT: Significant bleeding – emergency evaluation required.",
        reasoning:
          "Heavy, soaking, or non-stop bleeding after surgery suggests possible hematoma or vessel injury.",
        nextSteps: [
          "Apply firm pressure if visible bleeding",
          "Go to ER or call surgeon immediately",
          "Watch for dizziness, fast pulse, pale skin",
          "Avoid NSAIDs until cleared",
        ],
      };
    }

    return null;
  },

  // Returns ALL active high-risk alerts for display
  getHighRiskAlerts: async (patientId) => {
    await new Promise((r) => setTimeout(r, 400));
    const patientSymptoms = API.symptoms
      .filter((s) => s.patientId === patientId)
      .sort(
        (a, b) =>
          new Date(b.date + " " + b.time) - new Date(a.date + " " + a.time)
      );
    const patientCheckIns = API.checkIns
      .filter((c) => c.patientId === patientId)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    const recentSymptoms = patientSymptoms.slice(0, 10);
    const recentCheckIns = patientCheckIns.slice(0, 10);

    const alerts = [];

    recentSymptoms.forEach((symptom) => {
      const pattern = API.detectCriticalPatterns(symptom.description);
      if (pattern) {
        alerts.push({
          id: `alert-pattern-${symptom.id}`,
          type: pattern.type,
          priority: pattern.priority,
          urgency: pattern.urgency,
          title: pattern.recommendation.split(":")[0] || "Critical Alert",
          message: pattern.recommendation,
          reasoning: pattern.reasoning,
          nextSteps: pattern.nextSteps,
          timestamp: `${symptom.date} ${symptom.time}`,
          source: "symptom",
          symptomId: symptom.id,
          severity: symptom.severity,
          isActive: true,
        });
      } else if (symptom.riskLevel === "high" || symptom.severity >= 8) {
        alerts.push({
          id: `alert-generic-${symptom.id}`,
          type: "high_risk_generic",
          priority: "high",
          urgency: "urgent",
          title: "High-Risk Symptom Detected",
          message: `Severity ${symptom.severity}/10: ${symptom.description}`,
          reasoning: `High severity symptom reported on ${symptom.date}. Requires prompt review.`,
          nextSteps: [
            "Contact your doctor today",
            "Monitor closely",
            "Log any changes",
          ],
          timestamp: `${symptom.date} ${symptom.time}`,
          source: "symptom",
          symptomId: symptom.id,
          severity: symptom.severity,
          isActive: true,
        });
      }
    });

    const dizzyCountRecent = recentCheckIns.filter((c) => c.dizziness).length;
    const missedMedsRecent = recentCheckIns.filter((c) => !c.medication).length;

    if (dizzyCountRecent >= 3) {
      alerts.push({
        id: `alert-dizziness-${Date.now()}`,
        type: "recurrent_dizziness",
        priority: "medium",
        urgency: "within_24_hours",
        title: "Recurrent Dizziness Detected",
        message: `${dizzyCountRecent} episodes of dizziness in recent check-ins.`,
        reasoning:
          "Frequent dizziness may indicate medication side effects, dehydration, or blood pressure issues.",
        nextSteps: [
          "Check blood pressure",
          "Stay hydrated",
          "Contact doctor soon",
        ],
        timestamp:
          recentCheckIns[0]?.date || new Date().toISOString().split("T")[0],
        source: "checkin",
        isActive: true,
      });
    }

    if (missedMedsRecent >= 2) {
      alerts.push({
        id: `alert-adherence-${Date.now()}`,
        type: "med_non_adherence",
        priority: "medium",
        urgency: "within_48_hours",
        title: "Medication Non-Adherence Alert",
        message: `${missedMedsRecent} missed doses in recent check-ins.`,
        reasoning:
          "Inconsistent medication can delay healing and increase complication risk.",
        nextSteps: [
          "Set reminders",
          "Review barriers with doctor",
          "Resume schedule",
        ],
        timestamp:
          recentCheckIns[0]?.date || new Date().toISOString().split("T")[0],
        source: "checkin",
        isActive: true,
      });
    }

    // Sort: critical > high > medium, newest first
    alerts.sort((a, b) => {
      const prioOrder = { critical: 3, high: 2, medium: 1, low: 0 };
      const prioDiff = prioOrder[b.priority] - prioOrder[a.priority];
      if (prioDiff !== 0) return prioDiff;
      return new Date(b.timestamp) - new Date(a.timestamp);
    });

    return alerts;
  },

  generateAITreatmentRecommendation: (
    symptoms,
    checkIns,
    patient,
    avgSeverity
  ) => {
    if (!symptoms.length) {
      return {
        priority: "low",
        recommendation:
          "Continue routine monitoring and follow prescribed medication schedule.",
        reasoning:
          "No concerning symptoms reported. Patient recovery appears on track.",
        nextSteps: [
          "Complete daily check-ins",
          "Attend scheduled follow-up appointment",
          "Report any new symptoms immediately",
        ],
        medications: patient?.medicalRecord?.medications || [],
        urgency: "routine",
      };
    }

    const latestSymptoms = symptoms.slice(-3);
    const highRiskSymptoms = symptoms.filter((s) => s.riskLevel === "high");
    const mediumRiskSymptoms = symptoms.filter((s) => s.riskLevel === "medium");
    const recentPain = checkIns.slice(-3).map((c) => c.pain);
    const avgRecentPain =
      recentPain.reduce((a, b) => a + b, 0) / recentPain.length || 0;
    const dizzyCount = checkIns.filter((c) => c.dizziness).length;
    const missedMeds = checkIns.filter((c) => !c.medication).length;
    const latestDesc =
      latestSymptoms[latestSymptoms.length - 1]?.description || "";
    const pattern = API.detectCriticalPatterns(latestDesc);

    if (pattern) {
      return {
        priority: pattern.priority,
        recommendation: pattern.recommendation,
        reasoning: pattern.reasoning,
        nextSteps: pattern.nextSteps,
        urgency: pattern.urgency,
        timestamp: new Date().toLocaleString(),
        analysisMetrics: {
          totalSymptoms: symptoms.length,
          highRiskCount: highRiskSymptoms.length,
          mediumRiskCount: mediumRiskSymptoms.length,
          avgSeverity: avgSeverity.toFixed(1),
          avgRecentPain: avgRecentPain.toFixed(1),
          dizzyEpisodes: dizzyCount,
          missedMedications: missedMeds,
        },
      };
    }

    let priority = "low";
    let recommendation = "";
    let reasoning = "";
    let nextSteps = [];
    let urgency = "routine";
    let medications = patient?.medicalRecord?.medications || [];

    if (highRiskSymptoms.length > 0) {
      priority = "critical";
      urgency = "immediate";
      const latestHighRisk = highRiskSymptoms[highRiskSymptoms.length - 1];
      if (
        latestHighRisk.description.toLowerCase().includes("chest pain") ||
        latestHighRisk.description.toLowerCase().includes("breathing")
      ) {
        recommendation =
          "🚨 IMMEDIATE MEDICAL ATTENTION REQUIRED: Potential cardiovascular or respiratory emergency detected.";
        reasoning =
          "Chest pain and breathing difficulties post-surgery may indicate serious complications such as pulmonary embolism, cardiac events, or severe infection.";
        nextSteps = [
          "Call 911 or go to Emergency Room immediately",
          "Do not wait for scheduled appointment",
          "Contact surgeon's emergency line",
          "Monitor vital signs if possible",
        ];
      } else if (
        latestHighRisk.description.toLowerCase().includes("infection") ||
        latestHighRisk.description.toLowerCase().includes("fever") ||
        latestHighRisk.description.toLowerCase().includes("pus")
      ) {
        recommendation =
          "⚠️ URGENT: Possible surgical site infection requiring immediate evaluation.";
        reasoning =
          "Signs of infection detected. Post-surgical infections can rapidly worsen and require prompt antibiotic intervention.";
        nextSteps = [
          "Contact surgeon within 2-4 hours",
          "Take temperature every 2 hours",
          "Do NOT apply heat to affected area",
          "Prepare for possible ER visit or urgent clinic appointment",
          "Consider blood work and wound culture",
        ];
        medications = [
          ...medications,
          {
            name: "Broad-spectrum antibiotic (pending culture)",
            dosage: "To be prescribed by physician",
            purpose: "Infection control",
          },
        ];
      } else if (
        latestHighRisk.description.toLowerCase().includes("bleeding")
      ) {
        recommendation =
          "⚠️ URGENT: Evaluate for internal bleeding or hemorrhage.";
        reasoning =
          "Significant bleeding post-surgery requires immediate assessment to rule out vascular complications.";
        nextSteps = [
          "Apply direct pressure if external bleeding",
          "Contact surgeon immediately",
          "Prepare for urgent imaging (CT/MRI)",
          "Monitor for signs of shock (rapid pulse, dizziness, pale skin)",
        ];
      } else {
        recommendation =
          "⚠️ HIGH PRIORITY: Multiple high-risk symptoms detected requiring urgent medical review.";
        reasoning = `Patient has reported ${highRiskSymptoms.length} high-risk symptom(s) with average severity of ${avgSeverity}/10.`;
        nextSteps = [
          "Schedule urgent appointment within 24 hours",
          "Increase monitoring frequency",
          "Document all symptoms with photos if visible",
          "Consider emergency imaging or lab work",
        ];
      }
    } else if (
      avgSeverity >= 6 ||
      mediumRiskSymptoms.length >= 2 ||
      avgRecentPain >= 7
    ) {
      priority = "high";
      urgency = "within 48 hours";
      if (avgRecentPain >= 7) {
        recommendation =
          "Pain management inadequate - medication adjustment recommended.";
        reasoning = `Average pain level of ${avgRecentPain.toFixed(
          1
        )}/10 indicates current pain regimen is insufficient for patient comfort and healing.`;
        nextSteps = [
          "Contact physician for pain medication review",
          "Consider increasing dose or frequency of current medications",
          "Evaluate for nerve pain component (consider Gabapentin dose increase)",
          "Rule out complications causing increased pain",
          "Physical therapy consultation for non-pharmacological pain management",
        ];
        medications = [
          ...medications,
          {
            name: "Increase Oxycodone to 10mg",
            dosage: "Every 4-6 hours as needed",
            purpose: "Enhanced pain control",
          },
          {
            name: "Add Cyclobenzaprine 5mg",
            dosage: "At bedtime",
            purpose: "Muscle relaxation and sleep",
          },
        ];
      } else if (
        patient?.medicalRecord?.surgery.toLowerCase().includes("spinal") &&
        latestSymptoms.some(
          (s) =>
            s.description.toLowerCase().includes("radiating") ||
            s.description.toLowerCase().includes("leg pain")
        )
      ) {
        recommendation =
          "Nerve involvement detected - neurological assessment recommended.";
        reasoning =
          "Radiating pain post-spinal surgery may indicate nerve root compression or inflammation requiring specialist evaluation.";
        nextSteps = [
          "Schedule neurosurgery follow-up within 48 hours",
          "Consider MRI to evaluate surgical site",
          "Increase Gabapentin dose for neuropathic pain",
          "Physical therapy with nerve gliding exercises",
          "Monitor for progressive neurological deficits (numbness, weakness)",
        ];
        medications = [
          ...medications.filter((m) => !m.name.includes("Gabapentin")),
          {
            name: "Gabapentin 600mg",
            dosage: "3 times daily",
            purpose: "Neuropathic pain control",
          },
          {
            name: "Methylprednisolone taper",
            dosage: "Per physician protocol",
            purpose: "Reduce nerve inflammation",
          },
        ];
      } else {
        recommendation =
          "Moderate symptoms trending - enhanced monitoring and possible intervention needed.";
        reasoning = `${mediumRiskSymptoms.length} medium-risk symptoms detected. Proactive management can prevent escalation.`;
        nextSteps = [
          "Schedule follow-up within 3-5 days",
          "Increase check-in frequency to twice daily",
          "Continue current medications as prescribed",
          "Monitor for symptom progression",
        ];
      }
    } else if (missedMeds >= 2) {
      priority = "medium";
      urgency = "within 1 week";
      recommendation =
        "Medication non-adherence detected - patient education and support needed.";
      reasoning = `Patient has missed medications ${missedMeds} time(s). Poor adherence can delay healing and increase complication risk.`;
      nextSteps = [
        "Discuss barriers to medication adherence",
        "Set up medication reminders or pill organizer",
        "Review medication side effects and address concerns",
        "Consider simplifying medication regimen if possible",
        "Assess for pain medication abuse concerns vs. inadequate pain control",
      ];
    } else if (dizzyCount >= 2) {
      priority = "medium";
      urgency = "within 1 week";
      recommendation =
        "Recurrent dizziness - evaluate for medication side effects or orthostatic hypotension.";
      reasoning =
        "Frequent dizziness may be related to pain medications, dehydration, or blood pressure changes post-surgery.";
      nextSteps = [
        "Check blood pressure sitting and standing",
        "Review all medications for dizziness side effects",
        "Ensure adequate hydration (8 glasses water daily)",
        "Consider reducing opioid dose if pain is controlled",
        "Rule out inner ear involvement or anemia",
      ];
    } else {
      priority = "low";
      urgency = "routine follow-up";
      recommendation =
        "Recovery progressing well - continue current treatment plan.";
      reasoning =
        "Symptoms are mild and within expected post-operative range. No immediate concerns detected.";
      nextSteps = [
        "Continue prescribed medications as directed",
        "Maintain daily check-ins",
        "Follow activity restrictions",
        "Attend scheduled follow-up appointment on " +
          (patient?.medicalRecord?.followUpDate || "scheduled date"),
        "Gradually increase activity as tolerated",
      ];
    }

    return {
      priority,
      recommendation,
      reasoning,
      nextSteps,
      medications,
      urgency,
      timestamp: new Date().toLocaleString(),
      analysisMetrics: {
        totalSymptoms: symptoms.length,
        highRiskCount: highRiskSymptoms.length,
        mediumRiskCount: mediumRiskSymptoms.length,
        avgSeverity: avgSeverity.toFixed(1),
        avgRecentPain: avgRecentPain.toFixed(1),
        dizzyEpisodes: dizzyCount,
        missedMedications: missedMeds,
        adherenceRate:
          checkIns.length > 0
            ? (
                ((checkIns.length - missedMeds) / checkIns.length) *
                100
              ).toFixed(0) + "%"
            : "No data",
      },
    };
  },

  submitCheckIn: async (c) => {
    await new Promise((r) => setTimeout(r, 300));
    const newC = { id: API.checkIns.length + 1, ...c };
    API.checkIns.push(newC);
    return newC;
  },

  sendMessage: async (msg) => {
    await new Promise((r) => setTimeout(r, 300));
    const newMsg = {
      id: API.messages.length + 1,
      ...msg,
      timestamp: new Date().toLocaleString(),
    };
    API.messages.push(newMsg);
    return newMsg;
  },

  getMessages: async (patientId, doctorId) => {
    await new Promise((r) => setTimeout(r, 200));
    return API.messages.filter(
      (m) => m.patientId === patientId && m.doctorId === doctorId
    );
  },

  getSummary: async (pid) => {
    await new Promise((r) => setTimeout(r, 300));
    const symp = API.symptoms.filter((s) => s.patientId === pid);
    const checks = API.checkIns.filter((c) => c.patientId === pid);

    const avgSeverity =
      symp.length > 0
        ? symp.reduce((s, x) => s + x.severity, 0) / symp.length
        : 0;
    const high = symp.filter((s) => s.riskLevel === "high").length;
    const adherence =
      checks.length > 0
        ? (checks.filter((c) => c.medication).length / checks.length) * 100
        : 0;

    const narrative = API.generateNarrative(symp, checks);

    return {
      totalLogs: symp.length,
      avgSeverity: avgSeverity.toFixed(1),
      highRisk: high,
      trend:
        avgSeverity > 6
          ? "worsening"
          : avgSeverity > 4
          ? "stable"
          : "improving",
      adherence: adherence.toFixed(0),
      narrative,
      aiSummary: `${
        symp.length
      } symptoms logged, avg severity ${avgSeverity.toFixed(1)}/10. ${
        high > 0 ? `⚠️ ${high} high-risk alerts.` : "No critical alerts."
      } Med adherence: ${adherence.toFixed(0)}%.`,
    };
  },

  generateNarrative: (symp, checks) => {
    if (!symp.length) return "No symptoms reported.";

    let n =
      "CLINICAL NARRATIVE\n\nTimeline: " +
      (symp[0]?.date || "N/A") +
      " - " +
      (symp[symp.length - 1]?.date || "N/A") +
      "\n\nSYMPTOMS:\n";
    symp.forEach((s, i) => {
      n +=
        "• Day " +
        (i + 1) +
        ": " +
        s.description +
        " [" +
        s.severity +
        "/10, " +
        s.riskLevel.toUpperCase() +
        "]\n";
    });

    const avgPain = checks.reduce((s, c) => s + c.pain, 0) / checks.length || 0;
    const adherencePercent =
      checks.length > 0
        ? (
            (checks.filter((c) => c.medication).length / checks.length) *
            100
          ).toFixed(0)
        : "0";

    n +=
      "\nCHECK-INS:\n• Avg Pain: " +
      avgPain.toFixed(1) +
      "/10\n• Med Adherence: " +
      adherencePercent +
      "%\n";

    if (symp.some((s) => s.riskLevel === "high"))
      n += "\n⚠️ HIGH-RISK: Immediate evaluation needed.";

    return n;
  },

  getPatients: async (did) => {
    await new Promise((r) => setTimeout(r, 300));
    return API.users.filter((u) => u.role === "patient" && u.doctorId === did);
  },
};

export default API;
