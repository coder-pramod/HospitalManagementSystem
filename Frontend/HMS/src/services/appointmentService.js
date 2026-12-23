import axiosInstance from "../api/axiosInstance";

// GET ALL APPOINTMENTS
export const getAllAppointments = async () => {
  const response = await axiosInstance.get("/Appointment");
  return response.data;
};

// GET APPOINTMENT BY ID
export const getAppointmentById = async (id) => {
  const response = await axiosInstance.get(`/Appointment/${id}`);
  return response.data;
};

// ADD APPOINTMENT
export const addAppointment = async (appointmentData) => {
  try {
    const response = await axiosInstance.post(
      "/Appointment",
      appointmentData
    );

    console.log("Appointment Added Successfully:", response.data);

    return response.data;
  } catch (error) {
    console.error("Add Appointment Error:", error);
    throw error;
  }
};

// UPDATE APPOINTMENT
export const updateAppointment = async (id, appointmentData) => {
  try {
    const response = await axiosInstance.put(
      `/Appointment/${id}`,
      appointmentData
    );

    console.log("Appointment Updated Successfully:", response.status);

    return response.data;
  } catch (error) {
    console.error("Update Appointment Error:", error);
    throw error;
  }
};

// DELETE APPOINTMENT
export const deleteAppointment = async (id) => {
  try {
    const response = await axiosInstance.delete(`/Appointment/${id}`);

    console.log("Appointment Deleted Successfully:", response.status);

    return response.data;
  } catch (error) {
    console.error("Delete Appointment Error:", error);
    throw error;
  }
};