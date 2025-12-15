// src/App.jsx
import { useState } from "react";
import "./App.css";
import PatientList from "./components/PatientList";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import Analytics from "./pages/Analytics";
import PatientDetailsPage from "./pages/PatientDetailsPage";

function App() {
  const [view, setView] = useState("patients"); // "patients" | "patientDetails" | "analytics"
  const [selectedPatient, setSelectedPatient] = useState(null);

  const handleSelectPatient = (patient) => {
    setSelectedPatient(patient);
    setView("patientDetails"); // on passe à la page détails
  };

  const renderContent = () => {
    if (view === "analytics") return <Analytics />;
    if (view === "patientDetails")
      return (
        <PatientDetailsPage
          patient={selectedPatient}
          onBack={() => setView("patients")}
        />
      );
    // vue "patients" = liste simple
    return (
      <div className="flex-1 overflow-hidden bg-slate-100">
        <PatientList onSelectPatient={handleSelectPatient} />
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar onSelect={setView} />
      <div className="flex flex-col flex-1 bg-slate-100">
        <Topbar />
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
