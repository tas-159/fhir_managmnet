// src/components/AllergiesList.jsx
import { useEffect, useState } from "react";
import { getAllergiesByPatientId } from "../services/fhirService";
import Spinner from "./common/Spinner";

export default function AllergiesList({ patientId, onCountChange }) {
  const [allergies, setAllergies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!patientId) return;
    async function load() {
      setLoading(true);
      try {
        const data = await getAllergiesByPatientId(patientId);
        const entries = data.entry || [];
        const mapped = entries.map((e) => {
          const r = e.resource;
          return {
            id: r.id,
            name:
              r.code?.text ||
              r.code?.coding?.[0]?.display ||
              "Unknown allergy",
            criticality: r.criticality || "-",
            reaction:
              r.reaction?.[0]?.manifestation?.[0]?.text ||
              r.reaction?.[0]?.description ||
              "-",
          };
        });
        setAllergies(mapped);
        if (onCountChange) onCountChange(mapped.length);
      } catch (err) {
        console.error("Error loading allergies", err);
        setAllergies([]);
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
      <h3 className="text-lg font-semibold mb-3 text-slate-900">Allergies</h3>
      {loading ? (
        <Spinner label="Chargement des allergies..." />
      ) : allergies.length === 0 ? (
        <p className="text-gray-500 text-sm">Aucune allergie documentée.</p>
      ) : (
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead className="bg-slate-100 text-slate-800">
            <tr>
              <th className="py-2 px-3 border-b border-slate-200">Allergène</th>
              <th className="py-2 px-3 border-b border-slate-200">
                Criticité
              </th>
              <th className="py-2 px-3 border-b border-slate-200">Réaction</th>
            </tr>
          </thead>
          <tbody>
            {allergies.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50">
                <td className="py-2 px-3 border-b border-slate-200">
                  {a.name}
                </td>
                <td className="py-2 px-3 border-b border-slate-200">
                  {a.criticality}
                </td>
                <td className="py-2 px-3 border-b border-slate-200">
                  {a.reaction}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
