// src/components/ConditionsList.jsx
import { useEffect, useState } from "react";
import { getConditionsByPatientId } from "../services/fhirService";
import Spinner from "./common/Spinner";

export default function ConditionsList({ patientId, onCountChange }) {
  const [conditions, setConditions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!patientId) return;
    async function load() {
      setLoading(true);
      try {
        const data = await getConditionsByPatientId(patientId);
        const entries = data.entry || [];
        const mapped = entries.map((e) => {
          const r = e.resource;
          return {
            id: r.id,
            name:
              r.code?.text ||
              r.code?.coding?.[0]?.display ||
              r.code?.coding?.[0]?.code ||
              "Unknown condition",
            onset: r.onsetDateTime || r.onsetPeriod?.start || "-",
            status:
              r.clinicalStatus?.text ||
              r.clinicalStatus?.coding?.[0]?.display ||
              "-",
          };
        });
        setConditions(mapped);
        if (onCountChange) onCountChange(mapped.length);
      } catch (err) {
        console.error("Error loading conditions", err);
        setConditions([]);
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
        Conditions (Pathologies)
      </h3>
      {loading ? (
        <Spinner label="Chargement des conditions..." />
      ) : conditions.length === 0 ? (
        <p className="text-gray-500 text-sm">Aucune condition.</p>
      ) : (
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead className="bg-slate-100 text-slate-800">
            <tr>
              <th className="py-2 px-3 border-b border-slate-200">
                Pathologie
              </th>
              <th className="py-2 px-3 border-b border-slate-200">
                Date d'apparition
              </th>
              <th className="py-2 px-3 border-b border-slate-200">Statut</th>
            </tr>
          </thead>
          <tbody>
            {conditions.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="py-2 px-3 border-b border-slate-200">
                  {c.name}
                </td>
                <td className="py-2 px-3 border-b border-slate-200">
                  {c.onset}
                </td>
                <td className="py-2 px-3 border-b border-slate-200">
                  {c.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
