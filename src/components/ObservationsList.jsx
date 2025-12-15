// src/components/ObservationsList.jsx
import { useEffect, useState } from "react";
import { getObservationsByPatientId } from "../services/fhirService";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Spinner from "./common/Spinner";

export default function ObservationsList({ patientId, onCountChange }) {
  const [observations, setObservations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!patientId) return;
    async function load() {
      setLoading(true);
      try {
        const data = await getObservationsByPatientId(patientId);
        const entries = data.entry || [];
        const mapped = entries.map((e) => {
          const r = e.resource;

          // Texte pour le tableau
          const valueText =
            r.valueQuantity
              ? `${r.valueQuantity.value} ${r.valueQuantity.unit || ""}`
              : r.valueString ||
                r.valueCodeableConcept?.text ||
                "-";

          return {
            id: r.id,
            code:
              r.code?.text ||
              r.code?.coding?.[0]?.display ||
              r.code?.coding?.[0]?.code ||
              "Unknown",
            valueText,
            numericValue: r.valueQuantity?.value ?? null, // pour le graphique
            date: r.effectiveDateTime || r.issued || "-",
          };
        });
        setObservations(mapped);
        if (onCountChange) onCountChange(mapped.length);

      } catch (err) {
        console.error("Error loading observations", err);
        setObservations([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [patientId]);

  if (!patientId) return null;

  // Données pour le graphique Heart Rate
  const heartRateData = observations
    .filter((o) =>
      o.code.toLowerCase().includes("heart") ||
      o.code.toLowerCase().includes("hr")
    )
    .filter((o) => o.numericValue !== null)
    .map((o) => ({
      date: o.date,
      value: Number(o.numericValue),
    }));

  return (
    <div className="bg-white shadow-md rounded-xl p-5 border border-slate-200">
      <h3 className="text-lg font-semibold mb-3 text-slate-900">
        Observations
      </h3>

{loading ? (
  <Spinner label="Chargement des observations..." />
) : observations.length === 0 ? (
        <p className="text-gray-500 text-sm">Aucune observation.</p>
      ) : (
        <>
          {/* Tableau */}
          <table className="w-full text-left text-xs sm:text-sm border-collapse mb-4">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="py-2 px-3 border-b border-slate-200">Code</th>
                <th className="py-2 px-3 border-b border-slate-200">Valeur</th>
                <th className="py-2 px-3 border-b border-slate-200">Date</th>
              </tr>
            </thead>
            <tbody>
              {observations.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50">
                  <td className="py-2 px-3 border-b border-slate-200">
                    {o.code}
                  </td>
                  <td className="py-2 px-3 border-b border-slate-200">
                    {o.valueText}
                  </td>
                  <td className="py-2 px-3 border-b border-slate-200">
                    {o.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Graphique Heart Rate */}
          {heartRateData.length > 0 ? (
            <div className="mt-4">
              <h4 className="text-md font-semibold mb-2 text-slate-900">
                Évolution de la fréquence cardiaque
              </h4>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={heartRateData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#2563eb"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-gray-500 text-xs mt-2">
              Pas assez de données de fréquence cardiaque pour afficher un
              graphique.
            </p>
          )}
        </>
      )}
    </div>
  );
}
