import React, { useState } from "react";
import { XCircle, CheckCircle } from "lucide-react";
import { API } from "../api/mockApi";
import "../style.css";
const CheckInModal = ({ user, onClose, onDone }) => {
  const [data, setData] = useState({
    pain: 5,
    dizziness: false,
    medication: true,
    notes: "",
  });

  const submit = async () => {
    const now = new Date();
    await API.submitCheckIn({
      patientId: user.id,
      date: now.toISOString().split("T")[0],
      time: now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
      timestamp: now.toISOString(),
      ...data,
    });
    onDone();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Daily Check-In</h2>
          <button type="button" onClick={onClose}>
            <XCircle className="w-7 h-7 text-gray-400 hover:text-gray-600 transition-colors" />
          </button>
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-base font-medium mb-3 text-gray-700">
              Current pain level: {data.pain}/10
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={data.pain}
              onChange={(e) =>
                setData((prev) => ({ ...prev, pain: Number(e.target.value) }))
              }
              className="w-full accent-indigo-600 h-2 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div>
            <label className="block text-base font-medium mb-3 text-gray-700">
              Experiencing dizziness?
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() =>
                  setData((prev) => ({ ...prev, dizziness: false }))
                }
                className={`
                  py-3.5 px-6 rounded-xl font-semibold text-base transition-all duration-200 border-2
                  ${
                    data.dizziness === false
                      ? "bg-green-600 text-white border-green-700 shadow-md"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }
                `}
              >
                No
              </button>
              <button
                type="button"
                onClick={() =>
                  setData((prev) => ({ ...prev, dizziness: true }))
                }
                className={`
                  py-3.5 px-6 rounded-xl font-semibold text-base transition-all duration-200 border-2
                  ${
                    data.dizziness === true
                      ? "bg-red-600 text-white border-red-700 shadow-md"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }
                `}
              >
                Yes
              </button>
            </div>
          </div>
          <div>
            <label className="block text-base font-medium mb-3 text-gray-700">
              Took medication today as prescribed?
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() =>
                  setData((prev) => ({ ...prev, medication: true }))
                }
                className={`
                  py-3.5 px-6 rounded-xl font-semibold text-base transition-all duration-200 border-2
                  ${
                    data.medication === true
                      ? "bg-green-600 text-white border-green-700 shadow-md"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }
                `}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() =>
                  setData((prev) => ({ ...prev, medication: false }))
                }
                className={`
                  py-3.5 px-6 rounded-xl font-semibold text-base transition-all duration-200 border-2
                  ${
                    data.medication === false
                      ? "bg-red-600 text-white border-red-700 shadow-md"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }
                `}
              >
                No
              </button>
            </div>
          </div>
          <div>
            <label className="block text-base font-medium mb-3 text-gray-700">
              Additional notes (optional)
            </label>
            <textarea
              placeholder="How are you feeling overall? Any other concerns?"
              value={data.notes}
              onChange={(e) =>
                setData((prev) => ({ ...prev, notes: e.target.value }))
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 min-h-[100px] text-base resize-y"
            />
          </div>
          <button
            type="button"
            onClick={submit}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-3 shadow-sm hover:shadow-md active:scale-[0.98]"
          >
            <CheckCircle className="w-6 h-6" />
            Complete Check-In
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckInModal;
