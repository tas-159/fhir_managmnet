// src/components/PatientList.jsx
import { useEffect, useState } from "react";
import { getPatients, getPatientById } from "../services/fhirService";
import Spinner from "./common/Spinner";

export default function PatientList({ onSelectPatient }) {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [searchId, setSearchById] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPatients(search, page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  async function fetchPatients(searchTerm = "", pageNum = 1) {
    setLoading(true);
    try {
      const data = await getPatients(searchTerm, pageNum);
      console.log("data list patient", data);

      const entries = data.entry || [];
      const mapped = entries.map((e) => ({
        id: e.resource.id,
        name:
          (e.resource.name?.[0]?.given?.join(" ") || "") +
          " " +
          (e.resource.name?.[0]?.family || ""),
        gender: e.resource.gender || "-",
        birthDate: e.resource.birthDate || "-",
      }));
      setPatients(mapped);
    } catch (err) {
      console.error("Error fetching patients:", err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  }

  async function fetchPatientById(searchTerm = "") {
    if (!searchTerm) return;
    setLoading(true);
    try {
      const data = await getPatientById(searchTerm);
      console.log("patient by id", data);

      let patient = null;

      if (data.resourceType === "Patient") {
        patient = {
          id: data.id,
          name:
            (data.name?.[0]?.given?.join(" ") || "") +
            " " +
            (data.name?.[0]?.family || ""),
          gender: data.gender || "-",
          birthDate: data.birthDate || "-",
        };
      } else if (Array.isArray(data.entry)) {
        const e = data.entry[0]?.resource;
        if (e?.resourceType === "Patient") {
          patient = {
            id: e.id,
            name:
              (e.name?.[0]?.given?.join(" ") || "") +
              " " +
              (e.name?.[0]?.family || ""),
            gender: e.gender || "-",
            birthDate: e.birthDate || "-",
          };
        }
      }

      setPatients(patient ? [patient] : []);
      // Optionnel: sélectionner automatiquement le patient
      // if (patient && onSelectPatient) onSelectPatient(patient);
    } catch (err) {
      console.error("Error fetching patient:", err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchPatients(search, 1);
  };

  const handleSearchById = (e) => {
    e.preventDefault();
    setPage(1);
    fetchPatientById(searchId);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-800">
        FHIR Patient Viewer
      </h1>

      {/* Recherche par nom */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name..."
          className="flex-1 border border-gray-300 rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
        />
        <button
          type="submit"
          className="bg-blue-700 text-white rounded-lg px-5 py-3 hover:bg-blue-800 transition-colors"
        >
          Search
        </button>
      </form>

      {/* Recherche par ID */}
      <form onSubmit={handleSearchById} className="flex gap-3 mb-6">
        <input
          value={searchId}
          onChange={(e) => setSearchById(e.target.value)}
          placeholder="Search by ID..."
          className="flex-1 border border-gray-300 rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
        />
        <button
          type="submit"
          className="bg-blue-700 text-white rounded-lg px-5 py-3 hover:bg-blue-800 transition-colors"
        >
          Search by ID
        </button>
      </form>

      {/* Tableau */}
      {loading ? (
        <Spinner label="Chargement des patients..." />
      ) : (
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-slate-800 text-slate-50">
              <tr>
                <th className="py-3 px-5 border-b border-slate-700">ID</th>
                <th className="py-3 px-5 border-b border-slate-700">Name</th>
                <th className="py-3 px-5 border-b border-slate-700">Gender</th>
                <th className="py-3 px-5 border-b border-slate-700">
                  Birth Date
                </th>
              </tr>
            </thead>
            <tbody>
              {patients.length > 0 ? (
                patients.map((p, idx) => (
                  <tr
                    key={p.id}
                    className={`${
                      idx % 2 === 0
                        ? "bg-slate-900 text-slate-100"
                        : "bg-slate-800 text-slate-100"
                    } hover:bg-blue-900 cursor-pointer transition-colors`}
                    onClick={() => onSelectPatient && onSelectPatient(p)}
                  >
                    <td className="py-2 px-5 border-b border-slate-700 text-xs break-all">
                      {p.id}
                    </td>
                    <td className="py-2 px-5 border-b border-slate-700">
                      {p.name || "Unknown"}
                    </td>
                    <td className="py-2 px-5 border-b border-slate-700 capitalize">
                      {p.gender}
                    </td>
                    <td className="py-2 px-5 border-b border-slate-700">
                      {p.birthDate}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center py-4 text-slate-300 bg-slate-900"
                  >
                    Aucun patient trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}


      {/* Pagination */}
      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          className="px-5 py-2 bg-gray-300 text-gray-700 rounded-lg disabled:opacity-50 hover:bg-gray-400 transition-colors"
          disabled={page === 1}
        >
          Previous
        </button>
        <span className="text-gray-700 font-medium">Page {page}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-5 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
}
