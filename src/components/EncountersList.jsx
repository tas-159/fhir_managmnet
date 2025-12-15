// src/components/EncountersList.jsx
import { useEffect, useState } from "react";
import { getEncountersByPatientId } from "../services/fhirService";
import Spinner from "./common/Spinner";

export default function EncountersList({ patientId, onCountChange }) {
  const [encounters, setEncounters] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!patientId) return;
    async function load() {
      setLoading(true);
      try {
        const data = await getEncountersByPatientId(patientId);
        const entries = data.entry || [];
        const mapped = entries.map((e) => {
          const r = e.resource;
          return {
            id: r.id,
            type:
              r.type?.[0]?.text ||
              r.type?.[0]?.coding?.[0]?.display ||
              "Encounter",
            start: r.period?.start || "-",
            end: r.period?.end || "-",
            status: r.status || "-",
          };
        });
        setEncounters(mapped);
        if (onCountChange) onCountChange(mapped.length);
      } catch (err) {
        console.error("Error loading encounters", err);
        setEncounters([]);
        if (onCountChange) onCountChange(0);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [patientId, onCountChange]);

  if (!patientId) return null;

  return (
    <div className="bg-white shadow-md rounded-xl p-5 border border-slate-200">
      <h3 className="text-lg font-semibold mb-3 text-slate-900">
        Encounters (Visites)
      </h3>
      {loading ? (
        <Spinner label="Chargement des encounters..." />
      ) : encounters.length === 0 ? (
        <p className="text-gray-500 text-sm">Aucune visite trouvée.</p>
      ) : (
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead className="bg-slate-100 text-slate-800">
            <tr>
              <th className="py-2 px-3 border-b border-slate-200">Type</th>
              <th className="py-2 px-3 border-b border-slate-200">Début</th>
              <th className="py-2 px-3 border-b border-slate-200">Fin</th>
              <th className="py-2 px-3 border-b border-slate-200">Statut</th>
            </tr>
          </thead>
          <tbody>
            {encounters.map((enc) => (
              <tr key={enc.id} className="hover:bg-slate-50">
                <td className="py-2 px-3 border-b border-slate-200">
                  {enc.type}
                </td>
                <td className="py-2 px-3 border-b border-slate-200">
                  {enc.start}
                </td>
                <td className="py-2 px-3 border-b border-slate-200">
                  {enc.end}
                </td>
                <td className="py-2 px-3 border-b border-slate-200">
                  {enc.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
