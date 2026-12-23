import axiosInstance from "../api/axiosInstance";

// LOGIN
export const loginUser = async (loginData) => {
  const response = await axiosInstance.post("/Auth/login", loginData);

  // API response structure
  const authData = response.data.data;

  if (!authData?.token) {
    throw new Error("Token not received from server.");
  }

  localStorage.setItem("token", authData.token);

  localStorage.setItem(
    "user",
    JSON.stringify({
      userId: authData.userId,
      fullName: authData.fullName,
      email: authData.email,
      role: authData.role,
    })
  );

  return authData;
};

// LOGOUT
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// GET LOGGED-IN USER
export const getLoggedInUser = () => {
  const user = localStorage.getItem("user");

  try {
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

// CHECK AUTHENTICATION
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};