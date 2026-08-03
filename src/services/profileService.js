import API from "../api/axios";

/**
 * ===============================
 * Child Profile Service
 * ===============================
 */

// Get All Children
export const getAllChildren = async () => {
  try {
    const response = await API.get("/child");
    return response.data;
  } catch (error) {
    console.error("Error fetching child profiles:", error);
    throw error;
  }
};

// Get Child By ID
export const getChildById = async (id) => {
  try {
    const response = await API.get(`/child/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching child profile:", error);
    throw error;
  }
};

// Create Child Profile
export const createChild = async (childData) => {
  try {
    const response = await API.post("/child", childData);
    return response.data;
  } catch (error) {
    console.error("Error creating child profile:", error);
    throw error;
  }
};

// Update Child Profile
export const updateChild = async (id, childData) => {
  try {
    const response = await API.put(`/child/${id}`, childData);
    return response.data;
  } catch (error) {
    console.error("Error updating child profile:", error);
    throw error;
  }
};

// Delete Child Profile
export const deleteChild = async (id) => {
  try {
    const response = await API.delete(`/child/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting child profile:", error);
    throw error;
  }
};