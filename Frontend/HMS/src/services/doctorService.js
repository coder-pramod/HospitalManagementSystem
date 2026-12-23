import axiosInstance from "../api/axiosInstance";

// GET ALL DOCTORS
export const getAllDoctors = async () => {
  const response = await axiosInstance.get("/Doctor");
  return response.data;
};

// GET DOCTOR BY ID
export const getDoctorById = async (id) => {
  const response = await axiosInstance.get(`/Doctor/${id}`);
  return response.data;
};

// ADD DOCTOR
export const addDoctor = async (doctorData) => {
  try {
    const response = await axiosInstance.post("/Doctor", doctorData);

    console.log("Doctor Added Successfully:", response.data);

    return response.data;
  } catch (error) {
    console.error("Add Doctor Error:", error);
    throw error;
  }
};

// UPDATE DOCTOR
export const updateDoctor = async (id, doctorData) => {
  try {
    const response = await axiosInstance.put(
      `/Doctor/${id}`,
      doctorData
    );

    console.log("Doctor Updated Successfully:", response.status);

    return response.data;
  } catch (error) {
    console.error("Update Doctor Error:", error);
    throw error;
  }
};

// DELETE DOCTOR
export const deleteDoctor = async (id) => {
  try {
    const response = await axiosInstance.delete(`/Doctor/${id}`);

    console.log("Doctor Deleted Successfully:", response.status);

    return response.data;
  } catch (error) {
    console.error("Delete Doctor Error:", error);
    throw error;
  }
};