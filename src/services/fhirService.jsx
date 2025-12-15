import axios from "axios";

// Public HAPI FHIR server base URL
const FHIR_BASE_URL = '/fhir';


export async function getPatients(name = "", page = 1, count = 20) {
  try {
    const params = {
      _getpagesoffset: (page - 1) * count,
      _count: count,
    };
    if (name) params.name = name;

    const response = await axios.get(`${FHIR_BASE_URL}/Patient`, { params });
    console.log(response);
    
    return response.data;
  } catch (error) {
    console.error("Error fetching patients:", error);
    throw error;
  }
}
export async function getPatientById(id = "") {
  try {
    const response = await axios.get(`${FHIR_BASE_URL}/Patient/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching patients:", error);
    throw error;
  }
}

// 🔹 Observations
export async function getObservationsByPatientId(patientId, count = 50) {
  const params = {
    subject: `Patient/${patientId}`,
    _count: count,
  };
  const response = await axios.get(`${FHIR_BASE_URL}/Observation`, { params });
  return response.data;
}

// 🔹 Conditions
export async function getConditionsByPatientId(patientId, count = 50) {
  const params = {
    subject: `Patient/${patientId}`,
    _count: count,
  };
  const response = await axios.get(`${FHIR_BASE_URL}/Condition`, { params });
  return response.data;
}

// 🔹 Allergies
export async function getAllergiesByPatientId(patientId, count = 50) {
  const params = {
    patient: patientId,
    _count: count,
  };
  const response = await axios.get(
    `${FHIR_BASE_URL}/AllergyIntolerance`,
    { params }
  );
  return response.data;
}

// 🔹 Encounters
export async function getEncountersByPatientId(patientId, count = 50) {
  const params = {
    subject: `Patient/${patientId}`,
    _count: count,
  };
  const response = await axios.get(`${FHIR_BASE_URL}/Encounter`, { params });
  return response.data;
}