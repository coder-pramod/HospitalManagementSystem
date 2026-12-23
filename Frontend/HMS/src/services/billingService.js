import axiosInstance from "../api/axiosInstance";

// GET ALL BILLINGS
export const getAllBillings = async () => {
  const response = await axiosInstance.get("/Billing");
  return response.data;
};

// GET BILLING BY ID
export const getBillingById = async (id) => {
  const response = await axiosInstance.get(`/Billing/${id}`);
  return response.data;
};

// ADD BILLING
export const addBilling = async (billingData) => {
  try {
    const response = await axiosInstance.post("/Billing", billingData);

    console.log("Billing Added Successfully:", response.data);

    return response.data;
  } catch (error) {
    console.error("Add Billing Error:", error);
    throw error;
  }
};

// UPDATE BILLING
export const updateBilling = async (id, billingData) => {
  try {
    const response = await axiosInstance.put(
      `/Billing/${id}`,
      billingData
    );

    console.log("Billing Updated Successfully:", response.status);

    return response.data;
  } catch (error) {
    console.error("Update Billing Error:", error);
    throw error;
  }
};

// DELETE BILLING
export const deleteBilling = async (id) => {
  try {
    const response = await axiosInstance.delete(`/Billing/${id}`);

    console.log("Billing Deleted Successfully:", response.status);

    return response.data;
  } catch (error) {
    console.error("Delete Billing Error:", error);
    throw error;
  }
};