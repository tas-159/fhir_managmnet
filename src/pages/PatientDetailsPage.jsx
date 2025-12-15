// src/pages/PatientDetailsPage.jsx
import { useState } from "react";
import PatientProfile from "../components/PatientProfile";
import ObservationsList from "../components/ObservationsList";
import ConditionsList from "../components/ConditionsList";
import AllergiesList from "../components/AllergiesList";
import EncountersList from "../components/EncountersList";
import PatientSummaryCard from "../components/PatientSummaryCard";

export default function PatientDetailsPage({ patient, onBack }) {
  const [stats, setStats] = useState({
    observations: 0,
    conditions: 0,
    allergies: 0,
    encounters: 0,
  });

  if (!patient) {
    return (
      <div className="p-6">
        <p className="text-gray-600 text-sm">
          Aucun patient sélectionné. Retourne à la liste des patients.
        </p>
        {onBack && (
          <button
            onClick={onBack}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
          >
            Retour
          </button>
        )}
      </div>
    );
  }

  const patientId = patient.id;

  return (
    <div className="p-6 max-w-6xl mx-auto bg-slate-100 min-h-screen">
      {/* Bouton retour */}
      {onBack && (
        <button
          onClick={onBack}
          className="mb-4 px-4 py-2 bg-slate-800 text-white rounded-lg text-sm hover:bg-slate-900"
        >
          ← Retour à la liste des patients
        </button>
      )}

      <h1 className="text-3xl font-bold mb-6 text-slate-900">
        Dossier clinique du patient
      </h1>

      {/* Grille: profil à gauche, résumé à droite */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <PatientProfile patient={patient} />
        <PatientSummaryCard patient={patient} stats={stats} />
      </div>

      {/* Grille des listes cliniques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ObservationsList
          patientId={patientId}
          onCountChange={(count) =>
            setStats((s) => ({ ...s, observations: count }))
          }
        />
        <ConditionsList
          patientId={patientId}
          onCountChange={(count) =>
            setStats((s) => ({ ...s, conditions: count }))
          }
        />
        <AllergiesList
          patientId={patientId}
          onCountChange={(count) =>
            setStats((s) => ({ ...s, allergies: count }))
          }
        />
        <EncountersList
          patientId={patientId}
          onCountChange={(count) =>
            setStats((s) => ({ ...s, encounters: count }))
          }
        />
      </div>
    </div>
  );
}
