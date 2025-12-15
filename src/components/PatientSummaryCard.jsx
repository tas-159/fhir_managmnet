// src/components/PatientSummaryCard.jsx
export default function PatientSummaryCard({ patient, stats }) {
  const { observations, conditions, allergies, encounters } = stats;

  // Calcul simple de l'âge
  const age = (() => {
    if (!patient.birthDate) return "-";
    const dob = new Date(patient.birthDate);
    if (Number.isNaN(dob.getTime())) return "-";
    const diff = Date.now() - dob.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  })();

  return (
    <div className="bg-white shadow-md rounded-xl p-6 border border-slate-200">
      <h2 className="text-xl font-bold mb-4 text-slate-900">
        Résumé clinique
      </h2>
      <div className="space-y-2 text-sm text-slate-800">
        <div className="flex justify-between">
          <span className="font-semibold">Âge :</span>
          <span>{age === "-" ? "-" : `${age} ans`}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Observations :</span>
          <span>{observations}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Conditions :</span>
          <span>{conditions}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Allergies :</span>
          <span>{allergies}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Encounters :</span>
          <span>{encounters}</span>
        </div>
      </div>
    </div>
  );
}
