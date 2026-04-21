import React from "react";
import { FileText, Mic, Camera, CheckCircle, X } from "lucide-react";
import "../style.css";
const OptionsMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          <X className="w-7 h-7" />
        </button>
        <h2 className="text-2xl font-bold mb-6 text-center">Logging Options</h2>
        <div className="space-y-5">
          <div className="logging-option-card manual">
            <FileText className="logging-option-icon text-indigo-600 mx-auto" />
            <h3 className="text-xl font-semibold text-center mb-2">
              Manual Entry
            </h3>
            <p className="text-center text-gray-600 text-sm">
              Type your symptoms in detail. Best for describing complex
              feelings.
            </p>
          </div>
          <div className="logging-option-card voice">
            <Mic className="logging-option-icon text-green-600 mx-auto" />
            <h3 className="text-xl font-semibold text-center mb-2">
              Voice Recording
            </h3>
            <p className="text-center text-gray-600 text-sm">
              Speak your symptoms. Perfect for when typing is difficult.
            </p>
          </div>
          <div className="logging-option-card photo">
            <Camera className="logging-option-icon text-purple-600 mx-auto" />
            <h3 className="text-xl font-semibold text-center mb-2">
              Photo Upload
            </h3>
            <p className="text-center text-gray-600 text-sm">
              Take photos of wounds, rashes, or swelling for visual tracking.
            </p>
          </div>
          <div className="logging-option-card checkin">
            <CheckCircle className="logging-option-icon text-blue-600 mx-auto" />
            <h3 className="text-xl font-semibold text-center mb-2">
              Quick Check-In
            </h3>
            <p className="text-center text-gray-600 text-sm">
              Answer 3 quick questions daily. Takes less than 1 minute.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OptionsMenu;
