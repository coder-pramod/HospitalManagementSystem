import axiosInstance from "../api/axiosInstance";

// GET ALL PATIENTS
export const getAllPatients = async () => {
  const response = await axiosInstance.get("/Patient");
  return response.data;
};

// GET PATIENT BY ID
export const getPatientById = async (id) => {
  const response = await axiosInstance.get(`/Patient/${id}`);
  return response.data;
};

// ADD PATIENT
export const addPatient = async (patientData) => {
  try {
    const response = await axiosInstance.post("/Patient", patientData);

    console.log("Patient Added Successfully:", response.data);

    return response.data;
  } catch (error) {
    console.error("Add Patient Error:", error);
    throw error;
  }
};

// UPDATE PATIENT
export const updatePatient = async (id, patientData) => {
  try {
    const response = await axiosInstance.put(
      `/Patient/${id}`,
      patientData
    );

    console.log("Patient Updated Successfully:", response.status);

    return response.data;
  } catch (error) {
    console.error("Update Patient Error:", error);
    throw error;
  }
};

// DELETE PATIENT
export const deletePatient = async (id) => {
  try {
    const response = await axiosInstance.delete(`/Patient/${id}`);

    console.log("Patient Deleted Successfully:", response.status);

    return response.data;
  } catch (error) {
    console.error("Delete Patient Error:", error);
    throw error;
  }
};