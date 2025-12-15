// src/components/PatientProfile.jsx
import ObservationsList from "./ObservationsList";
import ConditionsList from "./ConditionsList";
import AllergiesList from "./AllergiesList";
import EncountersList from "./EncountersList";

export default function PatientProfile({ patient }) {
  const patientId = patient.id;
const telecom =
  patient.telecom?.find((t) => t.system === "phone")?.value || "-";
const addressLine = patient.address?.[0]?.line?.join(" ") || "";
const addressCity = patient.address?.[0]?.city || "";
const addressCountry = patient.address?.[0]?.country || "";
const identifiers =
  patient.identifier?.map((id) => `${id.system || ""} : ${id.value || ""}`) || [];

  return (
    <div className="space-y-6">
      {/* Carte infos patient */}
    <div className="bg-white shadow-md rounded-xl p-6 border border-slate-200">
      <h2 className="text-xl font-bold mb-4 text-slate-900">
        Profil du patient
      </h2>
      <div className="grid grid-cols-1 gap-3 text-sm text-slate-800">
        <div>
          <span className="font-semibold">Nom complet : </span>
          <span>{patient.name || "Inconnu"}</span>
        </div>
        <div>
          <span className="font-semibold">ID : </span>
          <span className="break-all">{patient.id}</span>
        </div>
        <div>
          <span className="font-semibold">Date de naissance : </span>
          <span>{patient.birthDate || "-"}</span>
        </div>
        <div>
          <span className="font-semibold">Sexe : </span>
          <span className="capitalize">{patient.gender || "-"}</span>
        </div>
      </div>
    </div>
<div>
  <span className="font-semibold">Téléphone : </span>
  <span>{telecom}</span>
</div>
<div>
  <span className="font-semibold">Adresse : </span>
  <span>{addressLine} {addressCity} {addressCountry}</span>
</div>
<div>
  <span className="font-semibold">Identifiants : </span>
  <ul className="list-disc list-inside">
    {identifiers.length > 0 ? (
      identifiers.map((id, idx) => <li key={idx}>{id}</li>)
    ) : (
      <li>-</li>
    )}
  </ul>
</div>

      {/* Listes cliniques */}
      <ObservationsList patientId={patientId} />
      <ConditionsList patientId={patientId} />
      <AllergiesList patientId={patientId} />
      <EncountersList patientId={patientId} />
    </div>
  );
}
